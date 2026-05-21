from pathlib import Path

root = Path('.')
open_tag = '<footer class="site-footer"><div><strong>HYDROSILL Holdings LTD</strong><p>'
open_replace = '<footer class="site-footer"><div class="footer-brand"><img src="img/logo/gemini-svg.jpg" alt="HYDROSILL logo" /><div><strong>HYDROSILL Holdings LTD</strong><p>'
close_tag = '</p></div><nav'
close_replace = '</p></div></div><nav'
social_block = '</p><div class="footer-meta"><div class="social-links"><a class="social-link" href="https://facebook.com/" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.5 3H17V0h-2.5C10.5 0 9 1.6 9 4.5V7H6v4h3v10h4V11h3.3l.7-4H13V4.7c0-.8.2-1.2 1.5-1.7z"/></svg></a><a class="social-link" href="https://instagram.com/" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 2H8C4.7 2 2 4.7 2 8v8c0 3.3 2.7 6 6 6h8c3.3 0 6-2.7 6-6V8c0-3.3-2.7-6-6-6zm4 8.8c0 .7-.6 1.3-1.3 1.3-.7 0-1.3-.6-1.3-1.3 0-.7.6-1.3 1.3-1.3.7 0 1.3.6 1.3 1.3zm-4.7 7.2c-2.3 0-4.2-1.9-4.2-4.2s1.9-4.2 4.2-4.2 4.2 1.9 4.2 4.2-1.9 4.2-4.2 4.2zm5.3-7.7c-.1-.2-.3-.3-.5-.3h-1.7c-.2 0-.4.1-.5.3l-.4.4c-.1.2-.1.4 0 .6l.4.4c.2.2.3.3.5.3h1.7c.2 0 .4-.1.5-.3l.4-.4c.1-.2.1-.4 0-.6l-.4-.4z"/></svg></a><a class="social-link" href="https://tiktok.com/" aria-label="TikTok"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 1.1h-2.1c0 3.3 2 5.4 4.9 5.6v-2.2c-1.4-.1-2.7-.7-3.8-1.7V1.1zM12 5.7c-3.6 0-6.5 2.9-6.5 6.5 0 3 2 5.5 4.6 6.2V13H9v-1.8h1.1V10c0-1.1.7-1.4 1.3-1.4.4 0 .8 0 .8.1v1.6H12c-.5 0-.6.2-.6.6v1h1.4l-.2 1.8H11.4v4.4c2.5-.5 4.4-2.9 4.4-5.5 0-3.6-2.9-6.5-6.5-6.5z"/></svg></a></div></div></footer>'

for html_file in root.glob('*.html'):
    text = html_file.read_text(encoding='utf-8')
    modified = text
    modified = modified.replace(open_tag, open_replace)
    modified = modified.replace(close_tag, close_replace)
    modified = modified.replace('</p></footer>', social_block)
    if modified != text:
        html_file.write_text(modified, encoding='utf-8')
        print(f'Updated {html_file.name}')
