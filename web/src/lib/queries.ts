export const siteSettingsQuery = /* groq */ `*[_type == "siteSettings"][0]`

export const homePageQuery = /* groq */ `*[_type == "homePage"][0]`

export const aboutPageQuery = /* groq */ `*[_type == "aboutPage"][0]`

export const servicesPageQuery = /* groq */ `*[_type == "servicesPage"][0]`

export const contactPageQuery = /* groq */ `*[_type == "contactPage"][0]`

export const areasOfPracticeQuery = /* groq */ `*[_type == "areaOfPractice"] | order(ordem asc)`

export const testimonialsQuery = /* groq */ `*[_type == "testimonial" && destaque == true]`

export const pricingPlansQuery = /* groq */ `*[_type == "pricingPlan"] | order(ordem asc)`
