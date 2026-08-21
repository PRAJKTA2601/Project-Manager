import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from core.models import Menu, SubMenu

def populate():
    dashboard = Menu.objects.create(title='Dashboard', url='/dashboard', icon='LayoutDashboard', order=1)
    
    reports = Menu.objects.create(title='Reports', url='', icon='FileText', order=2)
    SubMenu.objects.create(menu=reports, title='Products', url='/reports/products', order=1)
    SubMenu.objects.create(menu=reports, title='Orders', url='/reports/orders', order=2)
    SubMenu.objects.create(menu=reports, title='Customers', url='/reports/customers', order=3)
    SubMenu.objects.create(menu=reports, title='Inventory', url='/reports/inventory', order=4)
    
    settings = Menu.objects.create(title='Settings', url='/settings', icon='Settings', order=3)

if __name__ == '__main__':
    if not Menu.objects.exists():
        populate()
        print("Database populated successfully.")
    else:
        print("Menus already exist.")
