"""Forms used by the review pages."""

from django import forms

from .models import Review


class ReviewForm(forms.ModelForm):
    class Meta:
        model = Review
        fields = ["email", "rating", "comment"]
        labels = {
            "email": "Adresă de e-mail",
            "rating": "Evaluare (1–5)",
            "comment": "Comentariu",
        }
        widgets = {
            "comment": forms.Textarea(attrs={"rows": 5}),
        }
