# Chạy thử giao diện: python3 test_ui.py /đường/dẫn/dist/index.html  (cần playwright + Chrome)
import sys
from playwright.sync_api import sync_playwright
url='file://'+sys.argv[1]; out=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':780},device_scale_factor=2,has_touch=True)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
    pg.goto(url); pg.wait_for_timeout(300); pg.screenshot(path=out+'/1_home.png')
    pg.click('#langList .mcard >> nth=1'); pg.wait_for_timeout(150); pg.screenshot(path=out+'/1b_modes.png'); pg.click('#mBody .mcard >> nth=0'); pg.wait_for_timeout(200); pg.screenshot(path=out+'/2_topics_ja.png',full_page=True)
    pg.click('#tBody .lcard >> nth=0'); pg.wait_for_timeout(200); pg.screenshot(path=out+'/3_topic.png')
    # Ghép câu: giải bằng cách bấm đúng thứ tự
    pg.click('#oBody .lcard >> nth=1'); pg.wait_for_timeout(200); pg.screenshot(path=out+'/4_build.png')
    solve='''() => { const k=__gt; const fb=document.querySelector('.fb'); const tiles=[...document.querySelectorAll('.pool .tile:not(.used)')];
      return tiles.length; }'''
    for q in range(10):
        # dùng gợi ý cho câu đầu, các câu sau bấm đúng bằng gợi ý liên tục
        for _ in range(20):
            if pg.evaluate("document.querySelectorAll('.pool .tile:not(.used)').length")==0: break
            pg.click('text=💡 Gợi ý')
        if q==0: pg.screenshot(path=out+'/5_build_done.png')
        pg.click('.row2 button.pri')
        pg.wait_for_timeout(50)
        if pg.is_visible('#mWin'): break
    pg.screenshot(path=out+'/6_win.png'); print('win', pg.inner_text('#wTxt'))
    pg.click('#wBack'); pg.click('#oBody .lcard >> nth=2'); pg.wait_for_timeout(150); pg.screenshot(path=out+'/7_pick.png')
    pg.click('.opts button >> nth=0'); pg.screenshot(path=out+'/8_pick_ans.png'); pg.click('#pBack')
    pg.click('#oBody .lcard >> nth=3'); pg.wait_for_timeout(150); pg.screenshot(path=out+'/9_listen.png'); pg.click('#pBack')
    pg.click('#oBody .lcard >> nth=0'); pg.wait_for_timeout(150); pg.screenshot(path=out+'/10_learn.png'); pg.click('#pBack')
    pg.click('#oBack'); pg.click('text=Bảng chữ Hiragana'); pg.wait_for_timeout(150); pg.screenshot(path=out+'/11_kana.png'); pg.click('#pBack')
    pg.click('#tBack'); pg.click('#mBack'); pg.click('#langList .mcard >> nth=2'); pg.click('#mBody .mcard >> nth=0'); pg.click('#tBody .lcard >> nth=4'); pg.wait_for_timeout(150); pg.screenshot(path=out+'/16_topic_zh.png')
    pg.click('#oBody .lcard >> nth=1'); pg.wait_for_timeout(150); pg.screenshot(path=out+'/17_build_zh.png'); pg.click('#pBack'); pg.click('#oBack')
    pg.click('#tBack'); pg.click('#mBack'); pg.click('#natEn'); pg.wait_for_timeout(150); pg.screenshot(path=out+'/12_home_en.png')
    pg.click('#langList .mcard >> nth=0'); pg.click('#mBody .mcard >> nth=0'); pg.click('#tBody .lcard >> nth=3'); pg.wait_for_timeout(150); pg.screenshot(path=out+'/13_topic_en.png')
    pg.click('#oBody .lcard >> nth=1'); pg.wait_for_timeout(150); pg.screenshot(path=out+'/14_build_en.png')
    pg.click('#pBack'); pg.click('#oBack'); pg.click('text=Mix all topics'); pg.wait_for_timeout(150); pg.screenshot(path=out+'/15_mix.png')
    print('errs',errs)
    b.close()
