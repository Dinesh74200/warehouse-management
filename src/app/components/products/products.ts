import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as QRCode from 'qrcode';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class ProductsComponent implements OnInit {
  products: any[] = [];
  newProduct = { productName: '', productCode: '', description: '', quantity: 0, price: 0 };
  showForm = false;
  searchText = '';
  qrCodes: { [key: number]: string } = {};

  constructor(private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    fetch('http://localhost:8080/api/products')
      .then(res => res.json())
      .then(data => {
        this.products = [...data];
        this.products.forEach(p => this.generateQR(p));
        this.cdr.detectChanges();
      })
      .catch(err => console.error('Error loading products:', err));
  }

  getFilteredProducts() {
    if (!this.searchText) return this.products;
    return this.products.filter(p =>
      p.productName.toLowerCase().includes(this.searchText.toLowerCase()) ||
      p.productCode.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  getTotalQuantity() {
    return this.products.reduce((sum, p) => sum + p.quantity, 0);
  }

  getTotalValue() {
    return this.products.reduce((sum, p) => sum + (p.price * p.quantity), 0).toLocaleString('en-IN');
  }

  getLowStock() {
    return this.products.filter(p => p.quantity <= 10).length;
  }

  getProductImage(productName: string): string {
    const name = productName.toLowerCase();

    // Electronics
    if (name.includes('tv') || name.includes('television')) return '📺';
    if (name.includes('laptop') || name.includes('notebook')) return '💻';
    if (name.includes('phone') || name.includes('mobile') || name.includes('smartphone')) return '📱';
    if (name.includes('tablet') || name.includes('ipad')) return '📟';
    if (name.includes('monitor') || name.includes('screen') || name.includes('display')) return '🖥️';
    if (name.includes('camera')) return '📷';
    if (name.includes('printer')) return '🖨️';
    if (name.includes('keyboard')) return '⌨️';
    if (name.includes('mouse')) return '🖱️';
    if (name.includes('headphone') || name.includes('earphone') || name.includes('earbud')) return '🎧';
    if (name.includes('speaker') || name.includes('woofer')) return '🔊';
    if (name.includes('battery') || name.includes('charger')) return '🔋';
    if (name.includes('cable') || name.includes('wire') || name.includes('cord')) return '🔌';
    if (name.includes('router') || name.includes('modem') || name.includes('wifi')) return '📡';
    if (name.includes('hard disk') || name.includes('ssd') || name.includes('pendrive') || name.includes('usb')) return '💾';

    // Home Appliances
    if (name.includes('fridge') || name.includes('refrigerator')) return '🧊';
    if (name.includes('washing') || name.includes('washer')) return '🫧';
    if (name.includes('ac') || name.includes('air condition') || name.includes('cooler')) return '❄️';
    if (name.includes('fan')) return '🌀';
    if (name.includes('microwave') || name.includes('oven')) return '📦';
    if (name.includes('mixer') || name.includes('grinder') || name.includes('blender')) return '🥣';
    if (name.includes('iron')) return '👔';
    if (name.includes('vacuum') || name.includes('cleaner')) return '🧹';
    if (name.includes('heater') || name.includes('geyser')) return '🔥';
    if (name.includes('bulb') || name.includes('light') || name.includes('lamp') || name.includes('led')) return '💡';

    // Food & Groceries
    if (name.includes('rice') || name.includes('basmati')) return '🌾';
    if (name.includes('wheat') || name.includes('flour') || name.includes('atta')) return '🌾';
    if (name.includes('sugar') || name.includes('jaggery')) return '🍬';
    if (name.includes('salt')) return '🧂';
    if (name.includes('oil') || name.includes('ghee')) return '🫙';
    if (name.includes('masala') || name.includes('spice') || name.includes('pepper') || name.includes('turmeric') || name.includes('cumin')) return '🌶️';
    if (name.includes('tea') || name.includes('chai')) return '🍵';
    if (name.includes('coffee')) return '☕';
    if (name.includes('milk') || name.includes('dairy')) return '🥛';
    if (name.includes('biscuit') || name.includes('cookie') || name.includes('snack')) return '🍪';
    if (name.includes('noodle') || name.includes('pasta') || name.includes('maggi')) return '🍜';
    if (name.includes('bread') || name.includes('roti')) return '🍞';
    if (name.includes('sauce') || name.includes('ketchup') || name.includes('pickle')) return '🫙';
    if (name.includes('water') || name.includes('juice') || name.includes('drink') || name.includes('beverage')) return '🧃';
    if (name.includes('chocolate') || name.includes('candy')) return '🍫';

    // Personal Care & Hygiene
    if (name.includes('shampoo')) return '🧴';
    if (name.includes('soap') || name.includes('handwash')) return '🧼';
    if (name.includes('toothpaste') || name.includes('toothbrush')) return '🪥';
    if (name.includes('perfume') || name.includes('deo') || name.includes('deodorant')) return '🌸';
    if (name.includes('cream') || name.includes('lotion') || name.includes('moisturizer')) return '🧴';
    if (name.includes('razor') || name.includes('shaving')) return '🪒';
    if (name.includes('tissue') || name.includes('napkin') || name.includes('towel')) return '🧻';
    if (name.includes('diaper') || name.includes('baby')) return '👶';
    if (name.includes('sanitizer') || name.includes('disinfect')) return '🧴';

    // Clothing & Apparel
    if (name.includes('shirt') || name.includes('tshirt') || name.includes('top')) return '👕';
    if (name.includes('pant') || name.includes('trouser') || name.includes('jeans')) return '👖';
    if (name.includes('dress') || name.includes('saree') || name.includes('kurti')) return '👗';
    if (name.includes('jacket') || name.includes('coat') || name.includes('hoodie')) return '🧥';
    if (name.includes('shoe') || name.includes('sandal') || name.includes('slipper') || name.includes('boot')) return '👟';
    if (name.includes('sock') || name.includes('stocking')) return '🧦';
    if (name.includes('cap') || name.includes('hat') || name.includes('helmet')) return '🧢';
    if (name.includes('bag') || name.includes('backpack') || name.includes('handbag')) return '🎒';
    if (name.includes('belt')) return '🪢';
    if (name.includes('watch')) return '⌚';
    if (name.includes('glass') || name.includes('spectacle') || name.includes('sunglass')) return '👓';

    // Furniture & Home
    if (name.includes('chair') || name.includes('sofa') || name.includes('couch')) return '🪑';
    if (name.includes('table') || name.includes('desk')) return '🪞';
    if (name.includes('bed') || name.includes('mattress') || name.includes('pillow')) return '🛏️';
    if (name.includes('cupboard') || name.includes('wardrobe') || name.includes('shelf')) return '🗄️';
    if (name.includes('mirror')) return '🪞';
    if (name.includes('curtain') || name.includes('blind')) return '🪟';
    if (name.includes('carpet') || name.includes('mat') || name.includes('rug')) return '🟫';
    if (name.includes('clock')) return '🕐';

    // Tools & Hardware
    if (name.includes('hammer') || name.includes('nail')) return '🔨';
    if (name.includes('screw') || name.includes('screwdriver')) return '🔩';
    if (name.includes('drill')) return '🔧';
    if (name.includes('pipe') || name.includes('plumbing')) return '🔧';
    if (name.includes('paint') || name.includes('brush')) return '🎨';
    if (name.includes('lock') || name.includes('key')) return '🔑';
    if (name.includes('tape') || name.includes('glue')) return '📦';
    if (name.includes('scissor') || name.includes('cutter')) return '✂️';
    if (name.includes('ladder')) return '🪜';

    // Stationery & Office
    if (name.includes('pen') || name.includes('pencil') || name.includes('marker')) return '✏️';
    if (name.includes('paper') || name.includes('notebook') || name.includes('register')) return '📝';
    if (name.includes('file') || name.includes('folder') || name.includes('binder')) return '📁';
    if (name.includes('stapler') || name.includes('staple')) return '📎';
    if (name.includes('envelope') || name.includes('stamp')) return '✉️';
    if (name.includes('calculator')) return '🖩';
    if (name.includes('ink') || name.includes('toner')) return '🖊️';

    // Medical & Health
    if (name.includes('medicine') || name.includes('tablet') || name.includes('capsule') || name.includes('syrup')) return '💊';
    if (name.includes('mask') || name.includes('glove') || name.includes('ppe')) return '🧤';
    if (name.includes('thermometer')) return '🌡️';
    if (name.includes('bandage') || name.includes('first aid')) return '🩹';

    // Sports & Fitness
    if (name.includes('ball') || name.includes('cricket') || name.includes('football')) return '⚽';
    if (name.includes('gym') || name.includes('dumbbell') || name.includes('weight')) return '🏋️';
    if (name.includes('cycle') || name.includes('bicycle')) return '🚲';
    if (name.includes('bat')) return '🏏';
    if (name.includes('yoga')) return '🧘';

    // Vehicles & Auto
    if (name.includes('tyre') || name.includes('tire')) return '🛞';
    if (name.includes('engine') || name.includes('motor')) return '⚙️';
    if (name.includes('helmet')) return '🪖';

    // Packaging & Warehouse Supplies
    if (name.includes('box') || name.includes('carton') || name.includes('crate')) return '📦';
    if (name.includes('wrap') || name.includes('bubble')) return '🫧';
    if (name.includes('label') || name.includes('sticker') || name.includes('barcode')) return '🏷️';
    if (name.includes('forklift') || name.includes('trolley')) return '🚜';

    return '📦'; // default
  }

  addProduct() {
    fetch('http://localhost:8080/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(this.newProduct)
    })
    .then(res => res.json())
    .then(() => {
      this.loadProducts();
      this.newProduct = { productName: '', productCode: '', description: '', quantity: 0, price: 0 };
      this.showForm = false;
      this.cdr.detectChanges();
    })
    .catch(err => console.error('Error adding product:', err));
  }

  deleteProduct(id: number) {
    fetch('http://localhost:8080/api/products/' + id, { method: 'DELETE' })
      .then(() => {
        this.loadProducts();
        this.cdr.detectChanges();
      })
      .catch(err => console.error('Error deleting product:', err));
  }

  generateQR(product: any) {
    const data = 'ID:' + product.id + '|Name:' + product.productName + '|Code:' + product.productCode + '|Qty:' + product.quantity;
    QRCode.toDataURL(data).then((url: string) => {
      this.qrCodes[product.id] = url;
      this.cdr.detectChanges();
    });
  }

  goToStock() {
    this.router.navigate(['/stock']);
  }

  logout() {
    this.router.navigate(['/login']);
  }
}