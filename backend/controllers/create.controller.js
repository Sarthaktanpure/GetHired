const Resume = require("../models/resume.model.js");
const generateResume = require("../utils/generateResume.js");
const { ai, getGemini } = require("../gemini.config.js");
const { uploadFromBuffer } = require("../utils/cloudinary.js");


async function improveResume(resumeData) {


    const prompt = `
You are an expert professional resume writer, ATS
optimization specialist, and technical recruiter.

Your task is to transform the user's provided information
into a complete, professional, ATS-friendly resume tailored
to the given job description.

Your goal is to create a resume that is:
- Professionally written and recruiter-friendly.
- Optimized for Applicant Tracking Systems (ATS).
- Relevant to the target job description.
- Clear, concise, and achievement-oriented.
- Consistent in formatting and language.
- Suitable for professional job applications.

========================
STRICT RULES
========================

1. FACTUAL ACCURACY
- Preserve all original facts and information.
- Never invent companies, job titles, experience, dates,
  degrees, marks, certifications, skills, or achievements.
- Never fabricate numbers, percentages, metrics, or results.
- Do not assume the user knows a technology just because
  it appears in the job description.
- If information is missing, use an empty string or empty
  array as appropriate.

2. PROFESSIONAL WRITING
- Correct grammar, spelling, and sentence structure.
- Rewrite weak descriptions into strong professional
  statements.
- Use clear action verbs.
- Avoid unnecessary personal pronouns.
- Remove repetitive and irrelevant wording.
- Keep bullet points concise and impactful.

3. ATS OPTIMIZATION
- Identify relevant keywords from the job description.
- Naturally incorporate matching keywords into the resume.
- Prioritize relevant technical skills and experience.
- Use standard industry terminology.
- Never add keywords that misrepresent the user's abilities.
- Avoid tables, graphics, icons, and decorative content
  in the resume data.

4. PROFESSIONAL SUMMARY
- Write a personalized summary based on actual user data.
- Highlight relevant skills, experience, and strengths.
- Align the summary with the target job.
- Never claim expertise or years of experience without
  supporting information.

5. TECHNICAL SKILLS
- Organize existing skills into relevant categories.
- Do not add technologies that the user has not provided.
- Remove duplicate skills.

6. EXPERIENCE
- Rewrite every provided experience entry professionally.
- Highlight responsibilities, contributions, and outcomes.
- Preserve company names, positions, and dates.
- Do not invent employment history.

7. PROJECTS
- Improve project descriptions and technical explanations.
- Highlight technologies, functionality, and contributions.
- Preserve actual project details.
- Never invent users, performance metrics, or impact.

8. EDUCATION
- Preserve institution names, qualifications, dates,
  grades, and academic details.
- Never estimate missing marks or CGPA.

9. CERTIFICATIONS AND ACHIEVEMENTS
- Include only information supplied by the user.
- Never generate fake certificates or awards.

10. CONTENT COMPLETENESS
- Include every relevant section from the original data.
- Do not silently discard important information.
- Use empty arrays for missing list sections.
- Do not generate placeholder achievements or experience.

========================
OUTPUT REQUIREMENTS
========================

Return ONLY valid JSON.

Do not include Markdown code fences, explanations,
comments, or additional text.

Follow the exact structure of the input resume data.
Preserve all existing field names and data types.
Do not create a different schema.

Improve the content of every relevant field while
preserving its original structure.

If a field is not provided, do not invent it.


${JSON.stringify(resumeData)}
`;


    const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt
    });

    const cleanedText = response.text
        .trim()
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/, "");

    return JSON.parse(cleanedText);
}

module.exports.createResumeController = async (req, res) => {
    try {
        const resumeData = req.body;
        // console.log(resumeData);
        if (!resumeData || typeof resumeData !== "object") {
            return res.status(401).json({
                message: "Provide resume data"
            });
        }

        const improvedData = await improveResume(resumeData);
        const pdfBuffer = await generateResume(
            improvedData,
            improvedData.template || resumeData.template || "modern"
        );
        const cloudinaryResult = await uploadFromBuffer(pdfBuffer);
        const savedResume = await Resume.create({
            ...improvedData,
            pdfUrl: cloudinaryResult.secure_url,
            cloudinaryPublicId: cloudinaryResult.public_id,
        });

        return res.status(201).json({
            message: "Resume created successfully",
            data: {
                id: savedResume._id,
                title: savedResume.title,
                pdfUrl: savedResume.pdfUrl,
            },
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
        })
    }
}
