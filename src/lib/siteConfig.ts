export interface SocialLinks {
    linkedin?: string;
    facebook?: string;
    instagram?: string;
}

export const companyInfo = {
    legalName: "WSTAR TECHNOLOGIES LTD",
    registrationNumber: "RC 9068117",
};

export const socialLinks: Record<"wstar" | "aceAcad" | "plantiq", SocialLinks> = {
    wstar: {
        linkedin: "https://www.linkedin.com/company/wstartech",
        facebook: "https://www.facebook.com/61592403164987/",
        instagram: "https://www.instagram.com/wstar_tech/",
    },
    aceAcad: {
        linkedin: "https://www.linkedin.com/showcase/ace-acad",
        facebook: "https://www.facebook.com/share/1KqbUNbNYN/",
        instagram: "https://www.instagram.com/ace_acad_wstar",
    },
    plantiq: {
        linkedin: "https://www.linkedin.com/showcase/plantiq1",
        facebook: "https://www.facebook.com/share/17sPWK3R1p/",
        instagram: "https://www.instagram.com/plantiq_wstar",
    },
};

export const contactEmails = {
    general: "ibrahima@wstartech.ng",
    aiSolutions: "ibrahima@wstartech.ng",
};

export const productLinks = {
    aceAcadPlay: "https://play.google.com/store/apps/details?id=com.aceacad.mobile&pcampaignid=web_share",
    aceAcadWeb: "https://aceacad.wstartech.ng",
    aceOpportunity: "https://aceopp.wstartech.ng",
};
