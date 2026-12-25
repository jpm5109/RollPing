"""Run from repository root with Python, Playwright and Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from shutil import which

with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=which("chromium"))
    page = browser.new_page()
    page.clock.install()
    page.set_content("""<main style="margin-left:500px"><section aria-label="Captions"><div>Teacher: Hello</div></section>
    <textarea></textarea><button onclick="window.sent.push(document.querySelector('textarea').value);document.querySelector('textarea').value=''">Send</button></main>""")
    page.evaluate("window.sent=[]")
    source = Path("roll.js").read_text().replace("mode:'closed'", "mode:'open'")
    for _ in range(2):
        page.add_script_tag(content=source)
    assert page.locator("#arm").count()==1
    page.fill("#teacher","Teacher")
    page.fill("#student","Alex Rivera")
    page.click("#arm")
    assert "custom reply" in page.inner_text("#status")
    page.fill("#reply","Here & ready!")
    for pick, target in [("#cap","main div"),("#chat","textarea")]:
        page.click(pick)
        page.click(target)
    def caption(s):
        page.eval_on_selector("main section","(e,s)=>{const n=e.cloneNode(true);n.firstChild.textContent=s;e.replaceWith(n)}",s)
        page.clock.run_for(2300)
    name = "Teacher: Alex Rivera?"
    reply = "Here & ready!"
    page.click("#arm")
    page.clock.fast_forward(360000)
    assert "Live" in page.inner_text("#status")
    caption("Student: Alex Rivera")
    caption("Teacher: Alex Rivera please read")
    assert page.evaluate("sent")==[]
    caption(name)
    assert page.evaluate("sent")==[reply]
    page.click("#arm")
    page.clock.run_for(2300)
    assert page.evaluate("sent")==[reply]
    caption("Teacher: Next student")
    caption(name)
    assert page.evaluate("sent")==[reply,reply]
    page.click("#arm")
    page.click("#stop")
    caption("Teacher: Next")
    caption(name)
    page.click("#arm")
    page.clock.fast_forward(901000)
    assert "expired" in page.inner_text("#status")
    caption("Teacher: Hello")
    caption(name)
    assert page.evaluate("sent")==[reply,reply]
    page.fill("#student","Sam Lee")
    page.fill("#reply","I'm here, thank you.")
    page.click("#arm")
    caption("Teacher: Next")
    caption(name)
    assert len(page.evaluate("sent"))==2
    caption("Teacher: Sam Lee?")
    assert page.evaluate("sent")[-1]=="I'm here, thank you."
    print("Session and custom reply tests passed")
