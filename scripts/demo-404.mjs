// GitHub Pages has no SPA rewrites, so a deep link like /DrKhaledSalah/dashboard hits its 404 page.
// The demo build uses hash URLs, so this 404.html sends the visitor to /DrKhaledSalah/#/dashboard instead.
import { writeFileSync } from 'node:fs'

const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>Dr. Khaled Salah</title>
<meta name="robots" content="noindex">
<script>
  (function () {
    var l = window.location
    var base = '/' + l.pathname.split('/')[1] + '/'
    var rest = l.pathname.slice(base.length).replace(/\\/+$/, '')
    l.replace(base + '#/' + rest + l.search)
  })()
</script>
</head>
<body></body>
</html>
`
writeFileSync('dist-demo/404.html', html)
console.log('dist-demo/404.html written')
