from django import forms
from .models import CareerProfile

class CareerProfileForm(forms.ModelForm):
    class Meta:
        model = CareerProfile
        fields = ['title', 'description', 'duties', 'skills_required', 'educational_pathway',
                  'job_opportunities', 'average_salary', 'demand_level', 'future_outlook',
                  'icon', 'image', 'career_tags', 'related_courses']
        widgets = {
            'description': forms.Textarea(attrs={'rows': 4}),
            'duties': forms.Textarea(attrs={'rows': 4}),
            'skills_required': forms.Textarea(attrs={'rows': 3}),
            'educational_pathway': forms.Textarea(attrs={'rows': 3}),
            'job_opportunities': forms.Textarea(attrs={'rows': 3}),
            'future_outlook': forms.Textarea(attrs={'rows': 3}),
            'career_tags': forms.TextInput(attrs={'placeholder': 'science, health, biology'}),
        }
