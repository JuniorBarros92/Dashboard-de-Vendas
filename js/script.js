document.addEventListener('DOMContentLoaded', function() {
    updateCurrentDate();
    updateMetrics();
    createSalesChart();
    createGrowthChart();
    createProductsChart();
});

function updateCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateElement.textContent = today.toLocaleDateString('pt-BR', options);
}

function updateMetrics() {
    const totalSales = 15847.50;
    const totalOrders = 42;
    const newCustomers = 127;
    const avgTicket = totalSales / totalOrders;

    document.getElementById('totalSales').textContent = formatCurrency(totalSales);
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('avgTicket').textContent = formatCurrency(avgTicket);
    document.getElementById('newCustomers').textContent = newCustomers;

    animateValue('totalSales', 0, totalSales, 1500, true);
    animateValue('totalOrders', 0, totalOrders, 1500, false);
    animateValue('avgTicket', 0, avgTicket, 1500, true);
    animateValue('newCustomers', 0, newCustomers, 1500, false);
}

function formatCurrency(value) {
    return value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

function animateValue(id, start, end, duration, isCurrency) {
    const element = document.getElementById(id);
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = start + (end - start) * easeOutCubic(progress);
        
        if (isCurrency) {
            element.textContent = formatCurrency(current);
        } else {
            element.textContent = Math.floor(current);
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

function createSalesChart() {
    const ctx = document.getElementById('salesChart').getContext('2d');
    
    const labels = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
    const data = [12500, 15200, 11800, 18300, 16700, 22100, 15847];
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Vendas (R$)',
                data: data,
                backgroundColor: 'rgba(123, 47, 247, 0.8)',
                borderColor: 'rgba(255, 0, 255, 1)',
                borderWidth: 2,
                borderRadius: 8,
                hoverBackgroundColor: 'rgba(0, 245, 255, 0.9)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        family: 'Poppins'
                    },
                    bodyFont: {
                        size: 13,
                        family: 'Poppins'
                    },
                    callbacks: {
                        label: function(context) {
                            return 'Vendas: ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'R$ ' + (value / 1000).toFixed(0) + 'k';
                        },
                        font: {
                            family: 'Poppins',
                            size: 12
                        },
                        color: '#a0aec0'
                    },
                    grid: {
                        color: 'rgba(123, 47, 247, 0.2)'
                    }
                },
                x: {
                    ticks: {
                        font: {
                            family: 'Poppins',
                            size: 12
                        },
                        color: '#a0aec0'
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function createGrowthChart() {
    const ctx = document.getElementById('growthChart').getContext('2d');
    
    const labels = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const data = [45000, 52000, 48000, 61000, 58000, 67000, 72000, 78000, 85000, 92000, 98000, 105000];
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Vendas Mensais (R$)',
                data: data,
                borderColor: 'rgba(0, 245, 255, 1)',
                backgroundColor: 'rgba(0, 245, 255, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: 'rgba(0, 245, 255, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        family: 'Poppins'
                    },
                    bodyFont: {
                        size: 13,
                        family: 'Poppins'
                    },
                    callbacks: {
                        label: function(context) {
                            return 'Vendas: ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'R$ ' + (value / 1000).toFixed(0) + 'k';
                        },
                        font: {
                            family: 'Poppins',
                            size: 12
                        },
                        color: '#a0aec0'
                    },
                    grid: {
                        color: 'rgba(0, 245, 255, 0.2)'
                    }
                },
                x: {
                    ticks: {
                        font: {
                            family: 'Poppins',
                            size: 12
                        },
                        color: '#a0aec0'
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function createProductsChart() {
    const ctx = document.getElementById('productsChart').getContext('2d');
    
    const labels = ['Eletrônicos', 'Roupas', 'Alimentos', 'Livros', 'Outros'];
    const data = [35, 25, 20, 12, 8];
    const colors = [
        'rgba(123, 47, 247, 0.8)',
        'rgba(255, 0, 255, 0.8)',
        'rgba(0, 245, 255, 0.8)',
        'rgba(0, 255, 170, 0.8)',
        'rgba(255, 60, 172, 0.8)'
    ];
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                label: 'Vendas por Categoria',
                data: data,
                backgroundColor: colors,
                borderColor: '#fff',
                borderWidth: 3,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            family: 'Poppins',
                            size: 12
                        },
                        color: '#e2e8f0',
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        family: 'Poppins'
                    },
                    bodyFont: {
                        size: 13,
                        family: 'Poppins'
                    },
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            }
        }
    });
}
