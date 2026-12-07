<?php
// Easter egg HTCPCP (RFC 2324) : /teapot, /coffee, /cafe… → 418 I'm a teapot.
// (Le .htaccess ne peut pas émettre de 418 chez OVH : on passe par PHP.)
header('HTTP/1.1 418 I\'m a teapot', true, 418);
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache');
header('X-Robots-Tag: noindex');
readfile(__DIR__ . '/418.html');
