let map = document.querySelectorAll(".map-box svg path");
let map_district_section = document.querySelectorAll(".map-section .district-list-box ul li");
let map_district_section_icon = document.querySelectorAll(".map-section .district-list-box ul li i");
let toggle_details_box = document.querySelectorAll(".district-list-box ul .dist-details");

map.forEach((mapData, id) => {

    console.log(mapData.id, id);

    if (id === 33 || id === 25 || id === 26 || id === 32 || id === 13 || id === 31 || id === 30 || id === 17 || id === 11 || id === 18 || id === 1 || id === 7 || id === 2 || id === 12 || id === 9) {
        
        mapData.style.fill = "var(--primary-color)";

    }

});

map_district_section.forEach((districtData, id) => {

    map[7].style.fill = "var(--third-color)";

    districtData.addEventListener('click', () => {

        /** Chhattisgarh  */
        if (id === 0) {
            
            // Chhattisgarh
            map[7].style.fill = "var(--third-color)";
            map[7].style.transition = "all 0.5s ease";

            // Delhi
            map[9].style.fill = "var(--primary-color)";
            map[9].style.transition = "all 0.5s ease";

            // Gujrat
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Hariyana
            map[12].style.fill = "var(--primary-color)";
            map[12].style.transition = "all 0.5s ease";

            // Himachal Pradesh
            map[13].style.fill = "var(--primary-color)";
            map[13].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Punjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Telengana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";

            map_district_section[0].style.fontWeight = "bold";
            map_district_section_icon[0].classList.toggle('chhattisgarh-toggle-icon');
            map_district_section_icon[0].style.transition = "all 0.5s ease";
            toggle_details_box[0].classList.toggle('chhattisgarh-toggle-box');
            toggle_details_box[0].style.transition = "all 0.5s ease";

            // Delhi
            toggle_details_box[1].classList.remove('other-toggle-box');
            map_district_section_icon[1].classList.remove("other-toggle-icon");

            // Gujrat
            map_district_section_icon[2].classList.remove('other-toggle-icon');
            toggle_details_box[2].classList.remove('other-toggle-box');

            // Hariyana 
            toggle_details_box[3].classList.remove('other-toggle-box');
            map_district_section_icon[3].classList.remove('other-toggle-icon');

            // Himachal Pradesh
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Punjab
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[10].classList.remove('other-toggle-box');
            map_district_section_icon[10].classList.remove('other-toggle-icon');

            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');

            // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');


        }

        /** Delhi */
        if (id === 1) {
            
            // Delhi
            map[9].style.fill = "var(--third-color)";
            map[9].style.transition = "all 0.5s ease";

            // Chhattisgarh
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Gujrat
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Hariyana 
            map[12].style.fill = "var(--primary-color)";
            map[12].style.transition = "all 0.5s ease";

            // Himachal Pradesh
            map[13].style.fill = "var(--primary-color)";
            map[13].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Punjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Telengana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";
            
            // Chhattisgarh
            toggle_details_box[0].classList.add('chhattisgarh-toggle-box');
            toggle_details_box[0].style.transition = "all 0.5s ease";
            map_district_section_icon[0].classList.add('chhattisgarh-toggle-icon');
            map_district_section_icon[0].style.transition = "all 0.5s ease";

            toggle_details_box[1].classList.toggle('other-toggle-box');
            toggle_details_box[1].style.transition = "all 0.5s ease";
            map_district_section_icon[1].classList.toggle('other-toggle-icon');
            map_district_section_icon[1].style.transition = "all 0.5s ease";

            // Gujrat 
            map_district_section_icon[2].classList.remove('other-toggle-icon');
            toggle_details_box[2].classList.remove('other-toggle-box');

            // Hariyana 
            map_district_section_icon[3].classList.remove('other-toggle-icon');
            toggle_details_box[3].classList.remove('other-toggle-box');

            // Himachal Pradesh
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Punjab
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');

            // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');

        }

        /** Gujrat */
        if (id === 2) {
            
            // Gujrat
            map[11].style.fill = "var(--third-color)";
            map[11].style.transition = "all 0.5s ease";

            // Delhi
            map[9].style.fill = "var(--primary-color)";
            map[9].style.transition = "all 0.5s ease";

            // Chhattisgarh
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Hariyana
            map[12].style.fill = "var(--primary-color)";
            map[12].style.transition = "all 0.5s ease";

            // Himachal Pradesh
            map[13].style.fill = "var(--primary-color)";
            map[13].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Punjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Telengana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            // Delhi
            map_district_section_icon[1].classList.remove('other-toggle-icon');
            toggle_details_box[1].classList.remove('other-toggle-box');

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";

            // Chattisgarh
            toggle_details_box[0].classList.add('chhattisgarh-toggle-box');
            toggle_details_box[0].style.transition = "all 0.5s ease";
            map_district_section_icon[0].classList.add('chhattisgarh-toggle-icon');
            map_district_section_icon[0].style.transition = "all 0.5s ease";

            // Hariyana
            toggle_details_box[3].classList.remove('other-toggle-box');
            toggle_details_box[3].style.transition = "all 0.5s ease";
            map_district_section_icon[3].classList.remove('other-toggle-icon');
            map_district_section_icon[3].style.transition = "all 0.5s ease";

            // Himachal Pradesh
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Punjab
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');

            // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');

            toggle_details_box[2].classList.toggle('other-toggle-box');
            toggle_details_box[2].style.transition = "all 0.5s ease";
            map_district_section_icon[2].classList.toggle('other-toggle-icon');
            map_district_section_icon[2].style.transition = "all 0.5s ease";

        }

        /** Hariyana */
        if (id === 3) {
            
            // Hariyana
            map[12].style.fill = "var(--third-color)";
            map[12].style.transition = "all 0.5s ease";

            // Chhattisgarh
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Delhi
            map[9].style.fill = "var(--primary-color)";
            map[9].style.transition = "all 0.5s ease";

            // Gujrat
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Himachal Pradesh
            map[13].style.fill = "var(--primary-color)";
            map[13].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Punjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Telengana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";

            toggle_details_box[3].classList.toggle('other-toggle-box');
            toggle_details_box[3].style.transition = "all 0.5s ease";
            map_district_section_icon[3].classList.toggle('other-toggle-icon');
            map_district_section_icon[3].style.transition = "all 0.5s ease";

            // Chattisgarh
            toggle_details_box[0].classList.add('chhattisgarh-toggle-box');
            toggle_details_box[0].style.transition = "all 0.5s ease";
            map_district_section_icon[0].classList.add('chhattisgarh-toggle-icon');
            map_district_section_icon[0].style.transition = "all 0.5s ease";

            // Delhi
            toggle_details_box[1].classList.remove('other-toggle-box');
            map_district_section_icon[1].classList.remove('other-toggle-icon');

            // Gujrat
            toggle_details_box[2].classList.remove('other-toggle-box');
            map_district_section_icon[2].classList.remove('other-toggle-icon');

            // Himachal Pradesh
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Punjab
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[10].classList.remove('other-toggle-box');
            map_district_section_icon[10].classList.remove('other-toggle-icon');

            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');

            // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');

        }

        /** Himachal Pradesh */
        if(id === 4){

            // Himachal Pradesh
            map[13].style.fill = "var(--third-color)";
            map[13].style.transition = "all 0.5s ease";

            // Chhatisgarh
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Delhi
            map[9].style.fill = "var(--primary-color)";
            map[9].style.transition = "all 0.5s ease";

            // Gujrat
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Hariyana
            map[12].style.fill = "var(--primary-color)";
            map[12].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Punjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Telengana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";

            toggle_details_box[4].classList.toggle('other-toggle-box');
            toggle_details_box[4].style.transition = "all 0.5s ease";
            map_district_section_icon[4].classList.toggle('other-toggle-icon');
            map_district_section_icon[4].style.transition = "all 0.5s ease";

            // Chhatisgarh
            toggle_details_box[0].classList.add('chhattisgarh-toggle-box');
            toggle_details_box[0].style.transition = "all 0.5s ease";
            map_district_section_icon[0].classList.add('chhattisgarh-toggle-icon');
            map_district_section_icon[0].style.transition = "all 0.5s ease";

            // Delhi 
            toggle_details_box[1].classList.remove('other-toggle-box');
            map_district_section_icon[1].classList.remove('other-toggle-icon');

            // Gujrat
            toggle_details_box[2].classList.remove('other-toggle-box');
            map_district_section_icon[2].classList.remove('other-toggle-icon');

            // Hariyana
            toggle_details_box[3].classList.remove('other-toggle-box');
            map_district_section_icon[3].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Punjab
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[10].classList.remove('other-toggle-box');
            map_district_section_icon[10].classList.remove('other-toggle-icon');

            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');

            // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');

        }

        /** Maharashtra */
        if (id === 5) {
            
            // Maharashtra
            map[18].style.fill = "var(--third-color)";
            map[18].style.transition = "all 0.5s ease";

            // Himachal Pradesh
            map[13].style.fill = "var(--primary-color)";
            map[13].style.transition = "all 0.5s ease";

            // Chhatisgarh
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Delhi
            map[9].style.fill = "var(--primary-color)";
            map[9].style.transition = "all 0.5s ease";

            // Gujrat
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Hariyana
            map[12].style.fill = "var(--primary-color)";
            map[12].style.transition = "all 0.5s ease";

            // Punjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Telengana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";

            toggle_details_box[5].classList.toggle('other-toggle-box');
            toggle_details_box[5].style.transition = "all 0.5s ease";
            map_district_section_icon[5].classList.toggle('other-toggle-icon');
            map_district_section_icon[5].style.transition = "all 0.5s ease";

            // Chhatishgarh
            toggle_details_box[0].classList.add('chhattisgarh-toggle-box');
            map_district_section_icon[0].classList.add('chhattisgarh-toggle-icon');

            // Delhi
            toggle_details_box[1].classList.remove('other-toggle-box');
            map_district_section_icon[1].classList.remove('other-toggle-icon');

            // Gujrat
            toggle_details_box[2].classList.remove('other-toggle-box');
            map_district_section_icon[2].classList.remove('other-toggle-icon');

            // Hariyana
            toggle_details_box[3].classList.remove('other-toggle-box');
            map_district_section_icon[3].classList.remove('other-toggle-icon');

            // Himachal Pradesh
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

            // Punjab
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[10].classList.remove('other-toggle-box');
            map_district_section_icon[10].classList.remove('other-toggle-icon');

            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');

            // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');

        }

        /** Punjab */
        if (id === 6) {
            
            // Punjab
            map[25].style.fill = "var(--third-color)";
            map[25].style.transition = "all 0.5s ease";

            // Chhatisgarh
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Delhi
            map[9].style.fill = "var(--primary-color)";
            map[9].style.transition = "all 0.5s ease";

            // Gujrat 
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Hariyana
            map[12].style.fill = "var(--primary-color)";
            map[12].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Himachal Pradesh
            map[13].style.fill = "var(--primary-color)";
            map[13].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Telengana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";

            toggle_details_box[6].classList.toggle('other-toggle-box');
            toggle_details_box[6].style.transition = "all 0.5s ease";
            map_district_section_icon[6].classList.toggle('other-toggle-icon');
            map_district_section_icon[6].style.transition = "all 0.5s ease";

            // Chhatishgarh
            toggle_details_box[0].classList.add('chhattisgarh-toggle-box');
            toggle_details_box[0].style.transition = "all 0.5s ease";
            map_district_section_icon[0].classList.add('chhattisgarh-toggle-icon');
            map_district_section_icon[0].style.transition = "all 0.5s ease";

            // Delhi
            toggle_details_box[1].classList.remove('other-toggle-box');
            map_district_section_icon[1].classList.remove('other-toggle-icon');

            // Gujrat
            toggle_details_box[2].classList.remove('other-toggle-box');
            map_district_section_icon[2].classList.remove('other-toggle-icon');

            // Hariyana
            toggle_details_box[3].classList.remove('other-toggle-box');
            map_district_section_icon[3].classList.remove('other-toggle-icon');

            // Himachal Pradesh
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[10].classList.remove('other-toggle-box');
            map_district_section_icon[10].classList.remove('other-toggle-icon');

            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');

            // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');

        }

        /** Rajasthan */
        if (id === 7) {
            
            // Rajasthan 
            map[26].style.fill = "var(--third-color)";
            map[26].style.transition = "all 0.5s ease";

            // Chhatisgarh
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Delhi
            map[9].style.fill = "var(--primary-color)";
            map[9].style.transition = "all 0.5s ease";

            // Gujrat
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Hariyana
            map[12].style.fill = "var(--primary-color)";
            map[12].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Himachal Pradash
            map[13].style.fill = "var(--primary-color)";
            map[13].style.transition = "all 0.5s ease";

            // Panjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease"; 

            // West Bengal
            map[32].style.fill = "var(--primary-color)";
            map[32].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Telengana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";

            toggle_details_box[7].classList.toggle('other-toggle-box');
            toggle_details_box[7].style.transition = "all 0.5s ease";
            map_district_section_icon[7].classList.toggle('other-toggle-icon');
            map_district_section_icon[7].style.transition = "all 0.5s ease";

            // Chhatisgarh
            toggle_details_box[0].classList.add("chhattisgarh-toggle-box");
            map_district_section_icon[0].classList.add("chhattisgarh-toggle-icon");

            // Delhi
            toggle_details_box[1].classList.remove("other-toggle-box");
            map_district_section_icon[1].classList.remove('other-toggle-icon');

            // Gujrat
            toggle_details_box[2].classList.remove('other-toggle-box');
            map_district_section_icon[2].classList.remove('other-toggle-icon');

            // Hariyana
            toggle_details_box[3].classList.remove('other-toggle-box');
            map_district_section_icon[3].classList.remove('other-toggle-icon');

            // Himachal Pradesh
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Punjab
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[10].classList.remove('other-toggle-box');
            map_district_section_icon[10].classList.remove('other-toggle-icon');

            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');

            // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');

        }

        // West Bengal
        if(id === 8){

            // West Bangal
            map[32].style.fill = "var(--third-color)";
            map[32].style.transition = "all 0.5s ease";

            //Chhatisgarh
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Delhi
            map[9].style.fill = "var(--primary-color)";
            map[9].style.transition = "all 0.5s ease";

            // Gujrat
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Hariyana
            map[12].style.fill = "var(--primary-color)";
            map[12].style.transition = "all 0.5s ease";

            // Himachal Pradesh
            map[13].style.fill = "var(--primary-color)";
            map[13].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Punjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Telengana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";

            toggle_details_box[8].classList.toggle('other-toggle-box');
            toggle_details_box[8].style.transition = "all 0.5s ease";
            map_district_section_icon[8].classList.toggle('other-toggle-icon');
            map_district_section_icon[8].style.transition = "all 0.5s ease";

            // Chhatisgarh
            toggle_details_box[0].classList.add('chhattisgarh-toggle-box');
            map_district_section_icon[0].classList.add('chhattisgarh-toggle-icon');

            // Delhi
            toggle_details_box[1].classList.remove('other-toggle-box');
            map_district_section_icon[1].classList.remove('other-toggle-icon');

            // Gujrat
            toggle_details_box[2].classList.remove('other-toggle-box');
            map_district_section_icon[2].classList.remove('other-toggle-icon');

            // Hariyana 
            toggle_details_box[3].classList.remove('other-toggle-box');
            map_district_section_icon[3].classList.remove('other-toggle-icon');

            // Himachal Pradesh
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Punjab
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // Uttar Pradesh
            toggle_details_box[9].classList.remove('other-toggle-box');
            map_district_section_icon[9].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[10].classList.remove('other-toggle-box');
            map_district_section_icon[10].classList.remove('other-toggle-icon');

            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');

             // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');

        }

        // Uttar Pradesh
        if (id === 9) {
            
            // Uttar Pradesh
            map[30].style.fill = "var(--third-color)";
            map[30].style.transition = "all 0.5s ease";

            // Chhatisgarh
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Delhi
            map[9].style.fill = "var(--primary-color)";
            map[9].style.transition = "all 0.5s ease";

            // Gujrat
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Hariyana
            map[12].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Punjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // West Bengal 
            map[32].style.fill = "var(--primary-color)";
            map[32].style.transition = "all 0.5s ease";

            // Telengana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";

            toggle_details_box[9].classList.toggle('other-toggle-box');
            toggle_details_box[9].style.transition = "all 0.5s ease";
            map_district_section_icon[9].classList.toggle('other-toggle-icon');
            map_district_section_icon[9].style.transition = "all 0.5s ease";

            // Chhatisgarh
            toggle_details_box[0].classList.add('chhattisgarh-toggle-box');
            map_district_section_icon[0].classList.add('chhattisgarh-toggle-icon');

            // Delhi
            toggle_details_box[1].classList.remove('other-toggle-box');
            map_district_section_icon[1].classList.remove('other-toggle-icon');

            // Gujrat
            toggle_details_box[2].classList.remove('other-toggle-box');
            map_district_section_icon[2].classList.remove('other-toggle-icon');

            // Hariyana
            toggle_details_box[3].classList.remove('other-toggle-box');
            map_district_section_icon[3].classList.remove('other-toggle-icon');

            // Himachal Pradesh
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Punjab
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[10].classList.remove('other-toggle-box');
            map_district_section_icon[10].classList.remove('other-toggle-icon');
            
            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');
            
             // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');

        }

        // Uttarakhand
        if (id === 10) {
            
            // Uttarakhand
            map[31].style.fill = "var(--third-color)";
            map[31].style.transition = "all 0.5s ease";

            // Delhi
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Gujrat
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Hariyana
            map[12].style.fill = "var(--primary-color)";
            map[12].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Punjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // West Bengal
            map[32].style.fill = "var(--primary-color)";
            map[32].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Telengana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";

            toggle_details_box[10].classList.toggle('other-toggle-box');
            toggle_details_box[10].style.transition = "all 0.5s ease";
            map_district_section_icon[10].classList.toggle('other-toggle-icon');
            map_district_section_icon[10].style.transition = "all 0.5s ease";

            // Chhatisgarh
            toggle_details_box[0].classList.add('chhattisgarh-toggle-box');
            map_district_section_icon[0].classList.add('chhattisgarh-toggle-icon');

            // Delhi
            toggle_details_box[1].classList.remove('other-toggle-box');
            map_district_section_icon[1].classList.remove('other-toggle-icon');

            // Gujrat
            toggle_details_box[2].classList.remove('other-toggle-box');
            map_district_section_icon[2].classList.remove('other-toggle-icon');

            // Hariyana
            toggle_details_box[3].classList.remove('other-toggle-box');
            map_district_section_icon[3].classList.remove('other-toggle-icon');

            // Himachal Pradesh
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Punjab 
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttar Pradesh
            toggle_details_box[9].classList.remove('other-toggle-box');
            map_district_section_icon[9].classList.remove('other-toggle-icon');

            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');

             // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');

        }

        // Talangana
        if (id === 11) {
            
            // Talangana
            map[1].style.fill = "var(--third-color)";
            map[1].style.transition = "all 0.5s ease";

            // Chhatisgarh
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Delhi
            map[9].style.fill = "var(--primary-color)";
            map[9].style.transition = "all 0.5s ease";

            // Gujrat
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Hariyana
            map[12].style.fill = "var(--primary-color)";
            map[12].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Punjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // West Bengal
            map[32].style.fill = "var(--primary-color)";
            map[32].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";

            toggle_details_box[11].classList.toggle('other-toggle-box');
            toggle_details_box[11].style.transition = "all 0.5s ease";
            map_district_section_icon[11].classList.toggle('other-toggle-icon');
            map_district_section_icon[11].style.transition = "all 0.5s ease";

            // Chhatisgarh
            toggle_details_box[0].classList.add('chhattisgarh-toggle-box');
            map_district_section_icon[0].classList.add('chhattisgarh-toggle-icon');

            // Delhi
            toggle_details_box[1].classList.remove('other-toggle-box');
            map_district_section_icon[1].classList.remove('other-toggle-icon');

            // Gujrat
            toggle_details_box[2].classList.remove('other-toggle-box');
            map_district_section_icon[2].classList.remove('other-toggle-icon');

            // Hariyana
            toggle_details_box[3].classList.remove('other-toggle-box');
            map_district_section_icon[3].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

             // Himachal Pradesh
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Punjab
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttar Pradesh
            toggle_details_box[9].classList.remove('other-toggle-box');
            map_district_section_icon[9].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[10].classList.remove('other-toggle-box');
            map_district_section_icon[10].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');

             // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');

        }

        // Andhra Pradesh
        if(id === 12){

            // Andhra Pradehs
            map[2].style.fill = "var(--third-color)";
            map[2].style.transition = "all 0.5s ease";

            // Talangana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Chhatisgarh
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Delhi
            map[9].style.fill = "var(--primary-color)";
            map[9].style.transition = "all 0.5s ease";

            // Gujrat
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Hariyana
            map[12].style.fill = "var(--primary-color)";
            map[12].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Punjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // West Bengal
            map[32].style.fill = "var(--primary-color)";
            map[32].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            // Maddhya Pradesh
            map[17].style.fill = "var(--primary-color)";
            map[17].style.transition = "all 0.5s ease";

            toggle_details_box[12].classList.toggle('other-toggle-box');
            toggle_details_box[12].style.transition = "all 0.5s ease";
            map_district_section_icon[12].classList.toggle('other-toggle-icon');
            map_district_section_icon[12].style.transition = "all 0.5s ease";

            // Chhatisgarh
            toggle_details_box[0].classList.add('chhattisgarh-toggle-box');
            map_district_section_icon[0].classList.add('chhattisgarh-toggle-icon');

            // Delhi
            toggle_details_box[1].classList.remove('other-toggle-box');
            map_district_section_icon[1].classList.remove('other-toggle-icon');

            // Gujrat
            toggle_details_box[2].classList.remove('other-toggle-box');
            map_district_section_icon[2].classList.remove('other-toggle-icon');

            // Hariyana
            toggle_details_box[3].classList.remove('other-toggle-box');
            map_district_section_icon[3].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

            // Himachal Pradesh
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Punjab
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttar Pradesh
            toggle_details_box[9].classList.remove('other-toggle-box');
            map_district_section_icon[9].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[10].classList.remove('other-toggle-box');
            map_district_section_icon[10].classList.remove('other-toggle-icon');

            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Madhyapradesh
            toggle_details_box[13].classList.remove('other-toggle-box');
            map_district_section_icon[13].classList.remove('other-toggle-icon');

        }

        // Maddhya Pradesh
        if (id === 13) {
            
            // Maddhya Pradesh
            map[17].style.fill = "var(--third-color)";
            map[17].style.transition = "all 0.5s ease";

            // Andhra Pradehs
            map[2].style.fill = "var(--primary-color)";
            map[2].style.transition = "all 0.5s ease";

            // Talangana
            map[1].style.fill = "var(--primary-color)";
            map[1].style.transition = "all 0.5s ease";

            // Chhatisgarh
            map[7].style.fill = "var(--primary-color)";
            map[7].style.transition = "all 0.5s ease";

            // Delhi
            map[9].style.fill = "var(--primary-color)";
            map[9].style.transition = "all 0.5s ease";

            // Gujrat
            map[11].style.fill = "var(--primary-color)";
            map[11].style.transition = "all 0.5s ease";

            // Hariyana
            map[12].style.fill = "var(--primary-color)";
            map[12].style.transition = "all 0.5s ease";

            // Maharashtra
            map[18].style.fill = "var(--primary-color)";
            map[18].style.transition = "all 0.5s ease";

            // Punjab
            map[25].style.fill = "var(--primary-color)";
            map[25].style.transition = "all 0.5s ease";

            // Rajasthan
            map[26].style.fill = "var(--primary-color)";
            map[26].style.transition = "all 0.5s ease";

            // West Bengal
            map[32].style.fill = "var(--primary-color)";
            map[32].style.transition = "all 0.5s ease";

            // Uttar Pradesh
            map[30].style.fill = "var(--primary-color)";
            map[30].style.transition = "all 0.5s ease";

            // Uttarakhand
            map[31].style.fill = "var(--primary-color)";
            map[31].style.transition = "all 0.5s ease";

            toggle_details_box[13].classList.toggle('other-toggle-box');
            toggle_details_box[13].style.transition = "all 0.5s ease";
            map_district_section_icon[13].classList.toggle('other-toggle-icon');
            map_district_section_icon[13].style.transition = "all 0.5s ease";

            // Chhatisgarh
            toggle_details_box[0].classList.add('chhattisgarh-toggle-box');
            map_district_section_icon[0].classList.add('chhattisgarh-toggle-icon');

            // Delhi
            toggle_details_box[1].classList.remove('other-toggle-box');
            map_district_section_icon[1].classList.remove('other-toggle-icon');

            // Gujrat
            toggle_details_box[2].classList.remove('other-toggle-box');
            map_district_section_icon[2].classList.remove('other-toggle-icon');

            // Hariyana
            toggle_details_box[3].classList.remove('other-toggle-box');
            map_district_section_icon[3].classList.remove('other-toggle-icon');

            // Himachal Pradesh
            toggle_details_box[4].classList.remove('other-toggle-box');
            map_district_section_icon[4].classList.remove('other-toggle-icon');

            // Maharashtra
            toggle_details_box[5].classList.remove('other-toggle-box');
            map_district_section_icon[5].classList.remove('other-toggle-icon');

            // Punjab
            toggle_details_box[6].classList.remove('other-toggle-box');
            map_district_section_icon[6].classList.remove('other-toggle-icon');

            // Rajasthan
            toggle_details_box[7].classList.remove('other-toggle-box');
            map_district_section_icon[7].classList.remove('other-toggle-icon');

            // West Bengal
            toggle_details_box[8].classList.remove('other-toggle-box');
            map_district_section_icon[8].classList.remove('other-toggle-icon');

            // Uttar Pradesh
            toggle_details_box[9].classList.remove('other-toggle-box');
            map_district_section_icon[9].classList.remove('other-toggle-icon');

            // Uttarakhand
            toggle_details_box[10].classList.remove('other-toggle-box');
            map_district_section_icon[10].classList.remove('other-toggle-icon');

            // Telengana
            toggle_details_box[11].classList.remove('other-toggle-box');
            map_district_section_icon[11].classList.remove('other-toggle-icon');

            // Andhra Pradesh
            toggle_details_box[12].classList.remove('other-toggle-box');
            map_district_section_icon[12].classList.remove('other-toggle-icon');

        }

    });

})
