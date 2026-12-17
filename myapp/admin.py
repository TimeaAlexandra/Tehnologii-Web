from django.contrib import admin

from .models import Post, Review

admin.site.register(Review)
admin.site.register(Post)
