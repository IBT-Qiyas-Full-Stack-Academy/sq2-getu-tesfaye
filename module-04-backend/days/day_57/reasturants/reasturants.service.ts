import { Injectable } from '@nestjs/common';

@Injectable()
export class ReasturantsService {
    private restaurants = [
    { id: 1, name: 'Habesha Restaurant', totalSantim: 50000 },
    { id: 2, name: 'Lucy Restaurant', totalSantim: 30000 },
    { id: 3, name: 'Addis Restaurant', totalSantim: 70000 },
  ];

  findAll(sort?: string) {
    const result = [...this.restaurants];

    if (sort === '-totalSantim') {
      return result.sort((a, b) => b.totalSantim - a.totalSantim);
    }

    if (sort === 'totalSantim') {
      return result.sort((a, b) => a.totalSantim - b.totalSantim);
    }

    return result;
  }

  create(data: { name: string; totalSantim: number }) {
    const restaurant = {
      id: Date.now(),
      ...data,
    };

    this.restaurants.push(restaurant);

    return restaurant;
  }

  remove(id: number) {
    this.restaurants = this.restaurants.filter(
      (restaurant) => restaurant.id !== id,
    );
  }

  findOne(id: number) {
    return this.restaurants.find((restaurant) => restaurant.id === id);
  }
}
