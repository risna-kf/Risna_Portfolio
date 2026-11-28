from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
import os
import shutil

pdf_path = 'public/Fathima_Risna_CV.pdf'
doc = SimpleDocTemplate(
    pdf_path,
    pagesize=letter,
    rightMargin=36,
    leftMargin=36,
    topMargin=36,
    bottomMargin=36
)

styles = getSampleStyleSheet()

name_style = ParagraphStyle(
    'Name',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=22,
    leading=26,
    textColor=colors.HexColor('#141414')
)

title_style = ParagraphStyle(
    'Title',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=11,
    leading=14,
    textColor=colors.HexColor('#E85D04')
)

contact_style = ParagraphStyle(
    'Contact',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=9,
    leading=12,
    textColor=colors.HexColor('#555555')
)

section_heading = ParagraphStyle(
    'SectionHeading',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=11,
    leading=14,
    textColor=colors.HexColor('#141414'),
    spaceAfter=4
)

body_bold = ParagraphStyle(
    'BodyBold',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=9.5,
    leading=13,
    textColor=colors.HexColor('#141414')
)

body_sub = ParagraphStyle(
    'BodySub',
    parent=styles['Normal'],
    fontName='Helvetica-Oblique',
    fontSize=8.5,
    leading=11,
    textColor=colors.HexColor('#E85D04')
)

body_text = ParagraphStyle(
    'BodyText',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=8.5,
    leading=11.5,
    textColor=colors.HexColor('#333333')
)

story = []

# Header
story.append(Paragraph('FATHIMA RISNA', name_style))
story.append(Paragraph('Software Engineer &amp; Full-Stack Web / AI Developer', title_style))
story.append(Spacer(1, 3))
story.append(Paragraph('Sri Lanka &bull; risnakf14@gmail.com &bull; cst22071@std.uwu.ac.lk &bull; github.com/risna-kf &bull; linkedin.com/in/fathima-risna-1040b7263', contact_style))
story.append(Spacer(1, 6))
story.append(HRFlowable(width='100%', thickness=1.5, color=colors.HexColor('#E85D04'), spaceAfter=8))

# Profile
story.append(Paragraph('EXECUTIVE PROFILE', section_heading))
story.append(Paragraph('Passionate, results-driven Software Engineer and Computer Science Undergraduate at Uva Wellassa University of Sri Lanka. Specializing in high-performance full-stack web architectures (React 19, Next.js, Node.js, Express, TypeScript, PostgreSQL, Prisma) and scalable AI-driven solutions. Proven expertise leading enterprise admissions platforms, booking systems, and winning awards in national cybersecurity competitions.', body_text))
story.append(Spacer(1, 8))

# Education
story.append(Paragraph('EDUCATION', section_heading))
story.append(Paragraph('<b>B.Sc. (Hons) in Computer Science and Technology</b> &mdash; Uva Wellassa University of Sri Lanka', body_bold))
story.append(Paragraph('Department of Computer Science and Informatics &bull; Faculty of Applied Sciences (2023 &ndash; Present)', body_sub))
story.append(Paragraph('Focus areas: Full-Stack Web Engineering, Data Structures &amp; Algorithms, Object-Oriented Software Engineering, Database Systems, Cloud &amp; AI Architectures.', body_text))
story.append(Spacer(1, 4))
story.append(Paragraph('<b>Diploma in Information Technology</b> &mdash; CCS Campus, Kalmunai (2023)', body_bold))
story.append(Spacer(1, 8))

# Technical Skills
story.append(Paragraph('TECHNICAL SKILLS', section_heading))
skills_data = [
    [Paragraph('<b>Frontend:</b>', body_bold), Paragraph('Next.js 16, React 19, TypeScript, JavaScript (ES6+), Tailwind CSS, Vite, HTML5, CSS3, Responsive UI', body_text)],
    [Paragraph('<b>Backend &amp; DB:</b>', body_bold), Paragraph('Node.js, Express.js, RESTful APIs, PostgreSQL, Prisma ORM, Neon DB, MySQL', body_text)],
    [Paragraph('<b>AI &amp; Tools:</b>', body_bold), Paragraph('Google GenAI / Gemini, Cloudflare, Git, GitHub, Three.js, Docker basics, Linux / Shell, Postman', body_text)],
    [Paragraph('<b>Languages:</b>', body_bold), Paragraph('TypeScript, JavaScript, Python, Java, SQL', body_text)]
]
skills_table = Table(skills_data, colWidths=[80, 460])
skills_table.setStyle(TableStyle([
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('BOTTOMPADDING', (0,0), (-1,-1), 1.5),
    ('TOPPADDING', (0,0), (-1,-1), 1.5),
]))
story.append(skills_table)
story.append(Spacer(1, 8))

# Featured Projects
story.append(Paragraph('FEATURED PROJECTS', section_heading))
projects = [
    ('ACGS Platform (Australian College of Graduate Studies)', 'React 19, Next.js, Node.js, Express, Prisma, PostgreSQL, Neon DB', 'Enterprise admissions and digital management platform with role-based access control (RBAC), multi-stage applicant tracking, automated transactional notifications, and exportable PDF/CSV reports.'),
    ('CarVibes.lk Platform', 'Next.js, TypeScript, Tailwind CSS, REST APIs', 'Automotive detailing and car care web platform featuring online service booking, showroom packages, steam sanitation scheduling, and ceramic coating experiences.'),
    ('FreshLync Goods Platform', 'Next.js, React 19, Node.js, Cloud APIs', 'Verified supplier logistics and distribution portal streamlining B2B supply chains, live freight tracking, and automated inventory sync.'),
    ('Serendip Waves', 'Full-Stack Web, Modern UI, Cloud Integration', 'Interactive media and dynamic web platform crafted with disciplined responsive component design and reliable API integration.')
]
for title, tech, desc in projects:
    story.append(Paragraph(f'<b>{title}</b> &bull; <font color="#E85D04">{tech}</font>', body_bold))
    story.append(Paragraph(desc, body_text))
    story.append(Spacer(1, 3))
story.append(Spacer(1, 5))

# Honors & Certifications
story.append(Paragraph('HONORS &amp; CERTIFICATIONS', section_heading))
honors = [
    '<b>First Runner-Up &ndash; National Cybersecurity Competition 2025</b> (Cybersecurity Hub, UWU &bull; Supported by Google.org)',
    '<b>Introduction to Generative AI Studio</b> (Google Cloud &amp; Simplilearn SkillUp, Nov 2026)',
    '<b>Machine Learning Using Python</b> (Simplilearn SkillUp, Nov 2026)',
    '<b>Introduction to Cloud Computing</b> (Simplilearn SkillUp, Nov 2026)',
    '<b>AI Fundamentals Certification</b> (LEARN &bull; Supported by Google.org &amp; AVPN, 2025)',
    '<b>Cloud Computing &ndash; Microsoft Azure</b> (SysCare IT Solutions, Feb 2025)',
    '<b>Cybersecurity &amp; Ethical Hacking Essentials</b> (SysCare IT Solutions, Feb 2025)'
]
for h in honors:
    story.append(Paragraph(f'&bull; {h}', body_text))
    story.append(Spacer(1, 1.5))

doc.build(story)

shutil.copy2('public/Fathima_Risna_CV.pdf', 'public/cv.pdf')
print('CV PDF generated successfully, size =', os.path.getsize(pdf_path))
