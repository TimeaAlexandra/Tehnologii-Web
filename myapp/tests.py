"""Verificări pentru rutarea paginilor și încărcarea resurselor statice."""

from django.contrib.staticfiles import finders
from django.test import SimpleTestCase


class PageAndStaticFileTests(SimpleTestCase):
    PAGE_STYLES = {
        "/": "CSS/loading_style.css",
        "/home/": "CSS/home_style.css",
        "/galerie/": "CSS/galerie.css",
        "/universities/": "CSS/universities_style.css",
        "/chatbot/": "CSS/chatbot_style.css",
        "/login/": "CSS/login_style.css",
        "/register/": "CSS/register_style.css",
        "/books/": "CSS/books_style.css",
    }

    def test_pages_render_with_their_stylesheets(self):
        for url, stylesheet in self.PAGE_STYLES.items():
            with self.subTest(url=url):
                response = self.client.get(url)
                self.assertEqual(response.status_code, 200)
                self.assertContains(response, f"/static/{stylesheet}")

    def test_login_and_gallery_assets_are_discoverable(self):
        assets = (
            "CSS/loading_style.css",
            "CSS/login_style.css",
            "CSS/cursor.css",
            "JS/login_js.js",
            "JS/cursor.js",
            "JS/galerie.js",
            "JS/books.js",
            "CSS/books_style.css",
            "MEDIA/logo.png",
            "MEDIA/g1.jpg",
        )
        for asset in assets:
            with self.subTest(asset=asset):
                self.assertTrue(finders.find(asset), f"Nu a fost găsit fișierul static: {asset}")

    def test_gallery_uses_static_image_urls(self):
        response = self.client.get("/galerie/")
        self.assertContains(response, "/static/MEDIA/g1.jpg")
        self.assertContains(response, "/static/MEDIA/g2.jpg")
        self.assertContains(response, "/static/MEDIA/g3.jpg")

    def test_initial_screen_uses_loader_and_redirects_to_login(self):
        response = self.client.get("/")
        self.assertContains(response, 'content="2;url=/login/"')
        self.assertContains(response, 'class="loading-container"')
        self.assertContains(response, 'class="loader"')
        self.assertNotContains(response, 'class="login-container"')

    def test_book_search_route_is_linked_from_existing_pages(self):
        pages = ("/home/", "/galerie/", "/universities/", "/chatbot/", "/login/", "/register/")
        for url in pages:
            with self.subTest(url=url):
                response = self.client.get(url)
                self.assertEqual(response.status_code, 200)
                self.assertContains(response, 'href="/books/"')
