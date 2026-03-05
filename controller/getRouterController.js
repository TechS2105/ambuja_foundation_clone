import bannerApi from '../api/Banner/banner_api.js';
import ourApproachApi from '../api/Our Approach/our_approach_api.js';
import ourProgramsApi from '../api/Our Programs/our_programs_api.js';
import ourPresenceApi from '../api/Our Presence/our_presence_api.js';
import decadesSignificantImpactApi from '../api/Decads Of Significant Impact/decads_significant_impact.js';
import recognitionApi from '../api/Recognition/recognition_api.js';
import trustedPartnersApi from '../api/Trusted Partners/trusted_partners_api.js';

/** Get Root Router */
const getRootRouter = (req, res) => {

    res.render('../views/Home/index.ejs', {

        banner: bannerApi,
        our_approach_api: ourApproachApi,
        our_programs_api: ourProgramsApi,
        our_presence_api: ourPresenceApi,
        decades_significant_impact: decadesSignificantImpactApi,
        recognition: recognitionApi,
        trusted_partners: trustedPartnersApi

    });

}

export default {

    getRootRouter

}