const ctx =
document.getElementById("salesChart");

new Chart(ctx, {

  type: 'bar',

  data: {

    labels: [
      'Groceries',
      'Dairy',
      'Snacks',
      'Beverages'
    ],

    datasets: [{

      label: 'Sales',

      data: [120,90,150,70],

      borderWidth: 1

    }]

  }

});