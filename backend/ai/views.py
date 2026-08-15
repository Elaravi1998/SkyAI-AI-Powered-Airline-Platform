from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from ai.rag.service import RAGService
from ai.recommendation.engine import RecommendationEngine
from ai.disruption.assistant import DisruptionAssistant
from ai.tools.registry import ToolRegistry

class AIChatView(APIView):
    def post(self, request):
        message = request.data.get('message', '')
        conversation_id = request.data.get('conversation_id', 'default-session')

        if not message:
            return Response({"error": "Message parameter is required."}, status=status.HTTP_400_BAD_REQUEST)

        rag = RAGService()
        result = rag.generate_response(message, conversation_id=conversation_id)
        return Response(result, status=status.HTTP_200_OK)

class AIRecommendationView(APIView):
    def post(self, request):
        origin = request.data.get('origin', '')
        destination = request.data.get('destination', '')
        preference = request.data.get('preference', 'best_overall')

        result = RecommendationEngine.recommend(origin=origin, destination=destination, preference=preference)
        return Response(result, status=status.HTTP_200_OK)

class AIDisruptionAlertView(APIView):
    def post(self, request):
        flight_number = request.data.get('flight_number', '')
        if not flight_number:
            return Response({"error": "flight_number parameter is required."}, status=status.HTTP_400_BAD_REQUEST)

        result = DisruptionAssistant.evaluate_alert(flight_number=flight_number)
        return Response(result, status=status.HTTP_200_OK)

class AIToolsView(APIView):
    def get(self, request):
        tools = ToolRegistry.get_available_tools()
        return Response({"tools": tools}, status=status.HTTP_200_OK)

    def post(self, request):
        tool_name = request.data.get('tool_name', '')
        parameters = request.data.get('parameters', {})
        result = ToolRegistry.execute_tool(tool_name, parameters)
        return Response({"tool": tool_name, "result": result}, status=status.HTTP_200_OK)
