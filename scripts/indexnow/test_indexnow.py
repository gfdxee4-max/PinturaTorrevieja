import json
import unittest
from unittest.mock import Mock, patch

import delivery
from delivery import changes, deliver, production
from manifest import HOST, ORIGIN, fingerprint

SHA = "a" * 40
KEY = "b" * 32


def snapshot(**items):
    return {"version": 1, "pages": {ORIGIN + "/" + k: v * 64 for k, v in items.items()}}


def github():
    bot = {"id": 35613825, "login": "vercel[bot]"}
    return [
        [dict(id=12, sha=SHA, environment="Production", creator=bot)],
        [dict(creator=bot, environment="Production", state="success",
              environment_url="https://pintura-torrevieja-test-pinturatorrevieja.vercel.app")],
        {"statuses": [dict(context="Vercel", state="success", target_url=delivery.PROJECT+"id")]},
        {"object": {"sha": SHA}},
    ]


def vercel():
    return [{"id": "prj_123", "lastAliasRequest": None, "autoAssignCustomDomains": True,
             "targets": {"production": {"id": "dpl_1"}}},
            {"deployments": [dict(name="pintura-torrevieja", uid="dpl_1", readyState="READY", readySubstate="PROMOTED", target="production",
                 meta={"githubCommitSha": SHA}, url=github()[1][0]["environment_url"][8:])]},
            dict(alias=HOST, projectId="prj_123", deploymentId="dpl_1")]


class IndexNow(unittest.TestCase):
    def setUp(self):
        self.old = snapshot(es="1", en="2", it="3")
        self.new = snapshot(es="1", en="3", de="4")
        self.check = Mock()
        self.send = Mock()
        self.wait = Mock()

    def run_mock(self, previous, current, key=KEY):
        return deliver(previous, current, SHA, key, check=self.check,
                       send=self.send, sleep=self.wait)

    def test_initial_and_replay(self):
        with self.assertRaises(ValueError):
            self.run_mock(None, self.old)
        self.assertEqual(self.run_mock(self.new, self.new), 0)
        self.send.assert_not_called()

    def test_added_changed_deleted_once(self):
        self.send.side_effect = [(200, KEY.encode(), None), (202, b"", None)]
        self.assertEqual(self.run_mock(self.old, self.new), 3)
        dest, path, body = self.send.call_args.args
        self.assertEqual((dest, path), ("api.indexnow.org", "/indexnow"))
        data = json.loads(body)
        self.assertEqual(data["host"], HOST)
        self.assertEqual(data["keyLocation"], ORIGIN+"/"+KEY+".txt")
        self.assertEqual(data["urlList"], [ORIGIN+"/"+x for x in ("de", "en", "it")])

    def test_invalid_key_or_host(self):
        for key in ["", KEY+"/x", "0"*128]:
            with self.assertRaises(ValueError):
                self.run_mock(self.old, self.new, key)
        for url in ["http://"+HOST+"/x", ORIGIN+".test/x", ORIGIN+"/a?q=a", ORIGIN+"/../x"]:
            with self.assertRaises(ValueError):
                changes(self.old, {"version": 1, "pages": {url: "1"*64}})
        self.send.assert_not_called()

    def test_no_redirect_or_invalid_proof(self):
        for response in [(302, KEY.encode(), None), (200, b"incorrect", None), (200, KEY.encode()+b"\n", None)]:
            self.send.return_value = response
            with self.assertRaises(ValueError):
                self.run_mock(self.old, self.new)
            self.assertEqual(self.send.call_args.args[0], HOST)

    def test_large_batch(self):
        with self.assertRaises(ValueError):
            self.run_mock(self.old, snapshot(**{str(i): "1" for i in range(101)}))
        self.send.assert_not_called()

    def test_retry_and_rate_limit(self):
        for code, count in [(400, 1), (403, 1), (422, 1), (429, 1), (503, 3)]:
            self.send.reset_mock()
            self.send.side_effect = [(200, KEY.encode(), None)] + [(code, b"", None)]*3
            with self.assertRaises(RuntimeError):
                self.run_mock(self.old, self.new)
            self.assertEqual(self.send.call_count, count+1)
        self.send.side_effect = [(200, KEY.encode(), None), TimeoutError(), (200, b"", None)]
        self.assertEqual(self.run_mock(self.old, self.new), 3)

    def test_production_only(self):
        production(SHA, Mock(side_effect=github()), Mock(side_effect=vercel()))
        for i, key, value in [(0, "sha", "0"*40), (0, "environment", "Preview"),
                              (1, "creator", {}), (1, "state", "failure"),
                              (1, "environment_url", "https://example.com"),
                              (2, "target_url", "https://vercel.com/other"),
                              (3, "sha", "0"*40)]:
            data = github()
            item = data[i][0] if i < 2 else data[2]["statuses"][0] if i == 2 else data[3]["object"]
            item[key] = value
            with self.assertRaises(ValueError):
                production(SHA, Mock(side_effect=data), Mock(side_effect=vercel()))

    def test_superseded_before_post(self):
        self.check.side_effect = [None, ValueError()]
        self.send.return_value = (200, KEY.encode(), None)
        with self.assertRaises(ValueError):
            self.run_mock(self.old, self.new)
        self.assertEqual(self.send.call_count, 1)

    def test_off_by_default(self):
        with patch.dict("os.environ", {}, clear=True), self.assertRaises(ValueError):
            delivery.main()

    def test_content_not_build_noise(self):
        url = ORIGIN+"/es"
        doc = f'<link rel="canonical" href="{url}"><main>Hola</main><script>build1</script>'
        base = fingerprint(url, doc, [])
        self.assertEqual(base, fingerprint(url, doc.replace("build1", "build2"), []))
        self.assertNotEqual(base, fingerprint(url, doc.replace("Hola", "Adiós"), []))
        self.assertNotEqual(base, fingerprint(url, doc, [("photo", "updated")]))
        with self.assertRaises(ValueError):
            fingerprint(url, doc.replace(url, ORIGIN+"/en"), [])

    def test_delay_rollback_out_of_order(self):
        for index, field, value in [(0, "lastAliasRequest", {"jobStatus": "pending"}),
                                    (0, "lastAliasRequest", {"jobStatus": "in-progress"}),
                                    (0, "lastAliasRequest", {"jobStatus": "succeeded", "type": "rollback"}),
                                    (0, "autoAssignCustomDomains", False),
                                    (1, "readySubstate", "ROLLING"), (1, "readySubstate", "STAGED"),
                                    (1, "readyState", "BUILDING"), (1, "meta", {"githubCommitSha": "0"*40}),
                                    (1, "url", "stale"), (2, "alias", "example.com"),
                                    (2, "deploymentId", "rollback"), (2, "redirect", "example.com")]:
            data = vercel()
            (data[1]["deployments"][0] if index == 1 else data[index])[field] = value
            with self.assertRaises(ValueError):
                production(SHA, Mock(side_effect=github()), Mock(side_effect=data))

    def test_expired_checkpoint_and_manual_reset(self):
        current = snapshot(**{str(i): "1" for i in range(931)})
        for reset in ("", "RESET latest", "RESET "+"0"*40):
            with self.assertRaises(ValueError):
                delivery.checkpoint(current, SHA, KEY, None, reset, check=self.check, send=self.send)
        self.send.assert_not_called()
        self.send.return_value = (200, KEY.encode(), None)
        saved = delivery.checkpoint(current, SHA, KEY, None, "RESET "+SHA,
                                    check=self.check, send=self.send)
        self.assertEqual(saved["sha"], SHA)
        self.send.assert_called_once_with(HOST, "/"+KEY+".txt")
        self.send.reset_mock()
        with self.assertRaises(ValueError):
            delivery.checkpoint(current, SHA, KEY, self.old, "", check=self.check, send=self.send)
        self.send.assert_not_called()

    def test_retry_after(self):
        self.send.side_effect = [(200, KEY.encode(), None), (429, b"", "15"), (200, b"", None)]
        self.run_mock(self.old, self.new)
        self.wait.assert_called_once_with(15)
        self.assertEqual(self.check.call_count, 3)
        self.send.side_effect = [(200, KEY.encode(), None), (503, b"", "1800")]
        with self.assertRaises(ValueError):
            self.run_mock(self.old, self.new)
        with patch("delivery.time.time", return_value=0):
            self.assertEqual(delivery.delay("Thu, 01 Jan 1970 00:00:25 GMT", 0), 25)
