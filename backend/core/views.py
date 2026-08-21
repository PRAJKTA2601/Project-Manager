from rest_framework import viewsets
from .models import Menu
from .serializers import MenuSerializer

class MenuViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint that allows menus to be viewed.
    We only need ReadOnly here because Admin uses Jazzmin to edit.
    """
    queryset = Menu.objects.filter(is_active=True)
    serializer_class = MenuSerializer
