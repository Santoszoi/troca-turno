"""Run from project root after building the standalone demo; see README."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or None)
    page = b.new_page(viewport={"width":1280,"height":900})
    page.goto(Path('DEMO.html').resolve().as_uri())
    save = page.get_by_role("button",name="Baixar resumo .txt")
    expect(save).to_be_disabled()
    first = page.get_by_role("checkbox",name="CH-041",exact=False)
    first.focus()
    page.keyboard.press("Space")
    expect(first).to_be_checked()
    page.get_by_role("combobox",name="Equipe",exact=True).select_option("Expedição")
    expect(page.get_by_text("1 selecionado(s) · 1 fora do filtro")).to_be_visible()
    page.get_by_role("checkbox",name="CH-043",exact=False).check()
    note=page.get_by_label("Prévia para o próximo turno").input_value()
    assert "CH-041" in note and "CH-043" in note and "CH-042" not in note
    page.screenshot(path="media/plantao.png",full_page=True)
    with page.expect_download() as ev: save.click()
    assert ev.value.path().read_text()==note
    page.get_by_role("button",name="Selecionar texto").click()
    assert page.locator("textarea").evaluate("(e)=>e===document.activeElement && e.selectionEnd-e.selectionStart===e.value.length")
    page.set_viewport_size({"width":390,"height":844})
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    page.screenshot(path="media/celular.png",full_page=True)
    page.reload()
    expect(save).to_be_disabled()
    print("PASS: empty state, keyboard selection, hidden selection count, filtered selection, TXT content, text selection, mobile width, refresh reset.")
    print("Browser:",b.version)
    b.close()
