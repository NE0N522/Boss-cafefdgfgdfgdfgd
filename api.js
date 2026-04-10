"use strict";
const builtInMenu = [
    { id: 1,  title: "Эспрессо",          price: 180, description: "Классический крепкий кофе 30 мл", image: "https://picsum.photos/id/1015/300/200" },
    { id: 2,  title: "Доппио",            price: 220, description: "Двойной эспрессо", image: "https://picsum.photos/id/106/300/200" },
    { id: 3,  title: "Капучино",          price: 260, description: "С нежной молочной пенкой", image: "https://picsum.photos/id/201/300/200" },
    { id: 4,  title: "Латте",             price: 280, description: "Мягкий молочный кофе", image: "https://picsum.photos/id/292/300/200" },
    { id: 5,  title: "Флэт Уайт",         price: 290, description: "Австралийский хит", image: "https://picsum.photos/id/312/300/200" },
    { id: 6,  title: "Американо",         price: 200, description: "Эспрессо с горячей водой", image: "https://picsum.photos/id/133/300/200" },
    { id: 7,  title: "Мокко",             price: 310, description: "С шоколадом и взбитыми сливками", image: "https://picsum.photos/id/160/300/200" },
    { id: 8,  title: "Раф",               price: 300, description: "Сливки, ваниль, эспрессо", image: "https://picsum.photos/id/180/300/200" },
    { id: 9,  title: "Чёрный чай",        price: 150, description: "Классический цейлонский", image: "https://picsum.photos/id/292/300/200" },
    { id: 10, title: "Матча Латте",       price: 320, description: "Японский зелёный чай", image: "https://picsum.photos/id/312/300/200" },
    { id: 11, title: "Чизкейк Нью-Йорк",  price: 320, description: "Классический десерт", image: "https://picsum.photos/id/1080/300/200" },
    { id: 12, title: "Круассан",          price: 220, description: "Свежий с миндалём", image: "https://picsum.photos/id/201/300/200" },
    { id: 13, title: "Брауни",            price: 250, description: "Шоколадный десерт", image: "https://picsum.photos/id/133/300/200" },
    { id: 14, title: "Сэндвич с курицей", price: 390, description: "Свежий и сытный", image: "https://picsum.photos/id/292/300/200" }
];

export const fetchMenu = async () => {
    try {
        const grouped = {
            coffee: builtInMenu.filter(item => 
                ["эспрессо", "доппио", "капучино", "латте", "флэт", "американо", "мокко", "раф"].some(word => 
                    item.title.toLowerCase().includes(word)
                )
            ),
            tea: builtInMenu.filter(item => 
                item.title.toLowerCase().includes('чай') || 
                item.title.toLowerCase().includes('матча')
            ),
            dessert: builtInMenu.filter(item => 
                ["чизкейк", "круассан", "брауни"].some(word => 
                    item.title.toLowerCase().includes(word)
                )
            ),
            other: builtInMenu.filter(item => 
                !["эспрессо", "доппио", "капучино", "латте", "флэт", "американо", "мокко", "раф", "чай", "матча", "чизкейк", "круассан", "брауни"].some(word => 
                    item.title.toLowerCase().includes(word)
                )
            )
        };

        console.log(`Загружено ${builtInMenu.length} товаров (встроенные данные)`);
        return grouped;

    } catch (err) {
        console.error('Ошибка:', err);
        return null;
    }
};