from rest_framework import serializers
from .models import Menu, SubMenu


class SubMenuSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubMenu
        fields = ['id', 'title', 'url', 'order', 'is_active']


class MenuSerializer(serializers.ModelSerializer):
    # Only return submenus where is_active=True
    submenus = serializers.SerializerMethodField()

    class Meta:
        model = Menu
        fields = ['id', 'title', 'url', 'icon', 'order', 'is_active', 'submenus']

    def get_submenus(self, obj):
        active_submenus = obj.submenus.filter(is_active=True)
        return SubMenuSerializer(active_submenus, many=True).data
