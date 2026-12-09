const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const ts = require("typescript");

// Renders app/(auth)/signup/page.tsx with its server dependencies replaced, so
// the test sees which branch the page picks for a given Auth answer.
const code = ts.transpileModule(readFileSync(join(__dirname, "../app/(auth)/signup/page.tsx"), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX }
}).outputText;

function AuthForm() {}
function Link() {}
function signOutForSignupAction() {}

function loadPage({ user = null, registrationOpen = true } = {}) {
  const exports = {};
  new Function("require", "exports", code)((id) => {
    if (id === "@/components/auth-form") return { AuthForm };
    if (id === "next/link") return { default: Link };
    if (id === "@/components/ui/button") return { buttonVariants: () => "button" };
    if (id === "@/lib/auth-actions") return { signOutForSignupAction };
    if (id === "@/lib/supabase/server") return { createClient: async () => ({ auth: { getUser: async () => ({ data: { user }, error: user ? null : { name: "AuthSessionMissingError" } }) } }) };
    if (id === "@/lib/privacy-config") return { getPrivacyDeployment: () => ({ registrationOpen }), privacyContact: { email: "contact@example.invalid" } };
    return require(id);
  }, exports);
  return exports.default;
}

function walk(node, visit) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) return node.forEach((child) => walk(child, visit));
  visit(node);
  walk(node.props?.children, visit);
}

function text(node) {
  let result = "";
  walk(node, (element) => {
    for (const child of [element.props?.children].flat()) if (typeof child === "string") result += child;
  });
  return result;
}

test("signed-out visitors get the signup form when registration is open", async () => {
  const page = await loadPage()();
  assert.equal(page.type, AuthForm);
  assert.equal(page.props.mode, "signup");
});

test("a signed-in browser is told so on /signup instead of being sent into the account", async () => {
  for (const registrationOpen of [true, false]) {
    const page = await loadPage({ user: { id: "u1", email: "synthetic@example.invalid" }, registrationOpen })();
    assert.notEqual(page.type, AuthForm);
    const content = text(page);
    assert.match(content, /Þú ert þegar með aðgang/);
    assert.match(content, /skrá þig út/);
    const links = [];
    const forms = [];
    walk(page, (element) => {
      if (element.type === Link) links.push(element.props.href);
      if (element.type === "form") forms.push(element.props.action);
    });
    assert.deepEqual(links, ["/dashboard"]);
    assert.deepEqual(forms, [signOutForSignupAction]);
    walk(page, (element) => { if (element.type === "strong") assert.equal(element.props.children, "synthetic@example.invalid"); });
  }
});
