from django.urls import path
from .views import AIChatView, AIRecommendationView, AIDisruptionAlertView, AIToolsView

urlpatterns = [
    path('chat/', AIChatView.as_view(), name='ai-chat'),
    path('recommend/', AIRecommendationView.as_view(), name='ai-recommend'),
    path('flight-alert/', AIDisruptionAlertView.as_view(), name='ai-flight-alert'),
    path('tools/', AIToolsView.as_view(), name='ai-tools'),
]
