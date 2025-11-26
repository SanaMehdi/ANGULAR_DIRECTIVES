import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './item-list.html',
  styleUrls: ['./item-list.css'],
})
export class ItemListComponent {
  newItem: string = '';
  items: string[] = ['Apples', 'Bananas'];
  showList: boolean = true;

  addItem() {
    const trimmed = this.newItem.trim();
    if (trimmed) {
      this.items.push(trimmed);
      this.newItem = '';
    }
  }

  toggleList() {
    this.showList = !this.showList;
  }
}
