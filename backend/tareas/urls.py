from django.urls import path
from .views import TareaListView, TareaDetailView
 
urlpatterns = [
    path('tareas/', TareaListView.as_view()),
    path('tareas/<int:pk>/', TareaDetailView.as_view()),
]
