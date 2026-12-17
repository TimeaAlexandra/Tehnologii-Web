"""Application URL patterns."""

from django.urls import path

from . import views

urlpatterns = [
    path("", views.loadingscreen, name="loadingscreen"),
    path("home/", views.home, name="home"),
    path("galerie/", views.galerie, name="galerie"),
    path("universities/", views.universities, name="universities"),
    path("facultati/", views.universities, name="facultati"),
    path("chatbot/", views.chatbot, name="chatbot"),
    path("login/", views.login, name="login"),
    path("register/", views.register, name="register"),
    path("loadingscreen/", views.loadingscreen, name="loadingscreen-page"),
    path("books/", views.books, name="book_search"),
    path("post/<int:post_id>/", views.post_detail, name="post_detail"),
    path("submit-review/", views.submit_review, name="submit_review"),
    path("update-review/<int:review_id>/", views.update_review, name="update_review"),
    path("delete-review/<int:review_id>/", views.delete_review, name="delete_review"),
]
