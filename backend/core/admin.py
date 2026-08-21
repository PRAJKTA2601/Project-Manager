from django.contrib import admin
from .models import Menu, SubMenu


@admin.register(Menu)
class MenuAdmin(admin.ModelAdmin):
    list_display  = ('title', 'url', 'icon', 'order', 'is_active')
    list_editable = ('order', 'is_active')
    search_fields = ('title',)

    class Media:
        # Loads auto_url.js on the Add/Change Menu form
        # This auto-fills the URL field from the Title field
        js = ('admin/js/auto_url.js',)


@admin.register(SubMenu)
class SubMenuAdmin(admin.ModelAdmin):
    list_display  = ('title', 'menu', 'url', 'order', 'is_active')
    list_editable = ('order', 'is_active')
    list_filter   = ('menu',)
    search_fields = ('title',)

    class Media:
        # Same auto-URL behaviour for the SubMenu form
        js = ('admin/js/auto_url.js',)
