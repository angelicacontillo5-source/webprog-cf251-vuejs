const app = Vue.createApp({
  data() {
    return {
      message: "CSS and Javascript in their own folder",
      manyFoods: [
        { name: 'Burrito', url: 'home/img_burrito.svg' },
        { name: 'Salad', url: 'home/img_salad.svg' },
        { name: 'Cake', url: 'home/img_cake.svg' },
        { name: 'Soup', url: 'home/img_soup.svg' },
        { name: 'Fish', url: 'home/img_fish.svg' },
        { name: 'Pizza', url: 'home/img_pizza.svg' },
        { name: 'Rice', url: 'home/img_rice.svg' }
      ]
    };
  }
});

app.mount('#app');
