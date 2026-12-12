<!DOCTYPE html>
<html lang="{{ $page->language ?? 'en' }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    @if($page->baseUrl)
    <link rel="canonical" href="{{ $page->getUrl() }}">
    @endif
    <meta name="description" content="{{ $page->description }}">
    <title>{{ $page->title }}</title>
    @viteRefresh()
    <link rel="stylesheet" href="{{ vite('source/_assets/css/main.css') }}">
    <link rel="stylesheet" href="/assets/site.css">
    <link rel="stylesheet" href="https://assets.calendly.com/assets/external/widget.css">
    <script defer type="module" src="{{ vite('source/_assets/js/main.js') }}"></script>
    <script defer src="/assets/site.js"></script>
    <script async src="https://assets.calendly.com/assets/external/widget.js"></script>
</head>
<body class="antialiased bg-gray-100">
    @yield('body')
</body>
</html>
