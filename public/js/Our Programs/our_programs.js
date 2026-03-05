let card_box = document.querySelectorAll('.card-box'); // card box
let card_box_content = document.querySelectorAll('.card-box .card-details-box'); // card box content
let card_box_title = document.querySelectorAll('.card-box .card-details-box h4'); // card box title 
let card_box_para = document.querySelectorAll('.card-box .card-details-box p'); // card box para
let explore_button_icon = document.querySelectorAll('.card-box .explore-button i'); // card icon

card_box.forEach((card, id) => { 

    card.addEventListener('mouseover', () => {

        if (id === id) {
            
            card_box_content[id].style.backgroundColor = "var(--third-color)";
            card_box_content[id].style.transition = "all 0.5s ease";
            card_box_title[id].style.color = "var(--secondary-color)";
            card_box_title[id].style.transition = "all 0.5s ease";
            card_box_para[id].style.color = "var(--secondary-color)";
            card_box_para[id].style.transition = "all 0.5s ease";
            explore_button_icon[id].style.color = "var(--third-color)";
            explore_button_icon[id].style.transition = "all 0.5s ease";

        }

    });

    card.addEventListener('mouseout', () => {

        if (id === id) {
            
            card_box_content[id].style.backgroundColor = "var(--primary-color)";
            card_box_content[id].style.transition = "all 0.5s ease";
            card_box_title[id].style.color = "var(--third-color)";
            card_box_title[id].style.transition = "all 0.5s ease";
            card_box_para[id].style.color = "var(--seventh-color)";
            card_box_para[id].style.transition = "all 0.5s ease";
            explore_button_icon[id].style.color = "var(--secondary-color)";
            explore_button_icon[id].style.transition = "all 0.5s ease";

        }

    });

});
