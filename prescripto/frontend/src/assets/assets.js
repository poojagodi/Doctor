import appointment_img from './appointment_img.png'
import header_img from './header_img.png'
import group_profiles from './group_profiles.png'
import profile_pic from './profile_pic.png'
import contact_image from './contact_image.png'
import about_image from './about_image.png'
import logo from './logo.svg'
import dropdown_icon from './dropdown_icon.svg'
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.svg'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import stripe_logo from './stripe_logo.png'
import razorpay_logo from './razorpay_logo.png'
import doc1 from './doc1.png'
import doc2 from './doc2.png'
import doc3 from './doc3.png'
import doc4 from './doc4.png'
import doc5 from './doc5.png'
import doc6 from './doc6.png'
import doc7 from './doc7.png'
import doc8 from './doc8.png'
import doc9 from './doc9.png'
import doc10 from './doc10.png'
import doc11 from './doc11.png'
import doc12 from './doc12.png'
import doc13 from './doc13.png'
import doc14 from './doc14.png'
import doc15 from './doc15.png'
import Dermatologist from './Dermatologist.svg'
import Gastroenterologist from './Gastroenterologist.svg'
import General_physician from './General_physician.svg'
import Gynecologist from './Gynecologist.svg'
import Neurologist from './Neurologist.svg'
import Pediatricians from './Pediatricians.svg'


export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo
}

export const specialityData = [
    {
        speciality: 'General physician',
        image: General_physician
    },
    {
        speciality: 'Gynecologist',
        image: Gynecologist
    },
    {
        speciality: 'Dermatologist',
        image: Dermatologist
    },
    {
        speciality: 'Pediatricians',
        image: Pediatricians
    },
    {
        speciality: 'Neurologist',
        image: Neurologist
    },
    {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist
    },
]

export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Richard James',
        image: doc1,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Richard James is dedicated to providing compassionate and patient-focused healthcare, '+
       'with a strong emphasis on accurate diagnosis, personalized treatment plans, and long-term wellness.'+
       'He believes in building trust with his patients through clear communication, preventive care, ' +
       'and evidence-based medical practices. Dr. James strives to ensure that each patient receives the ' +
       'highest standard of medical attention tailored to their unique needs.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc2',
        name: 'Dr. Emily Larson',
        image: doc2,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Emily Larson is committed to providing comprehensive and compassionate care for women ' +
       'at every stage of life, from adolescence to menopause and beyond. She focuses on preventive ' +
       'health, early detection of concerns, and creating personalized treatment plans to support ' +
       'her patients, overall well-being. Dr. Larson believes in fostering a safe and comfortable ' +
       'environment where women can openly discuss their health, ensuring they receive the highest ' +
       'quality of gynecological care.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc3',
        name: 'Dr. Sarah Patel',
        image: doc3,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Dr. Sarah Patel is passionate about helping patients achieve healthy and radiant skin ' +
       'through personalized and effective dermatological care. She specializes in the diagnosis ' +
       'and treatment of various skin conditions, while also focusing on preventive skincare and ' +
       'aesthetic treatments. Dr. Patel is dedicated to educating her patients about proper skin ' +
       'health, empowering them to feel confident and comfortable in their own skin.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc4',
        name: 'Dr. Christopher Lee',
        image: doc4,
        speciality: 'Pediatricians',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Dr. Christopher Lee is dedicated to providing compassionate and attentive healthcare for ' +
       'children, from infancy through adolescence. He focuses on preventive care, growth and ' +
       'development monitoring, and the treatment of both acute and chronic childhood conditions. ' +
       'Dr. Lee strives to create a friendly and comforting environment where young patients feel ' +
       'at ease, while working closely with parents to support their child’s overall health and ' +
       'well-being.',
        fees: 40,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc5',
        name: 'Dr. Jennifer Garcia',
        image: doc5,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Jennifer Garcia is committed to delivering expert care in the diagnosis and treatment ' +
       'of neurological disorders, including conditions affecting the brain, spinal cord, and nervous system. ' +
       'She emphasizes a patient-centered approach, combining advanced medical knowledge with compassion ' +
       'to provide personalized treatment plans. Dr. Garcia is dedicated to improving her patients’ quality ' +
       'of life through early detection, effective management, and ongoing support.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc6',
        name: 'Dr. Andrew Williams',
        image: doc6,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Andrew Williams is dedicated to providing comprehensive and compassionate care for ' +
       'patients with neurological conditions, ranging from common nerve disorders to complex brain ' +
       'and spinal cord diseases. He focuses on accurate diagnosis, innovative treatment options, ' +
       'and long-term management strategies to support his patients’ health. Dr. Williams believes ' +
       'in clear communication and collaborative decision-making, ensuring that each patient feels ' +
       'informed and confident in their care plan.',        
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc7',
        name: 'Dr. Christopher Davis',
        image: doc7,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Christopher Davis has a strong commitment to delivering comprehensive medical care, ' +
       'focusing on preventive medicine, early diagnosis, and effective treatment strategies. ' +
       'He believes in a patient-centered approach that ensures every individual receives personalized ' +
       'attention and the highest standard of care.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc8',
        name: 'Dr. Timothy White',
        image: doc8,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Timothy White is dedicated to providing exceptional gynecological care, supporting women ' +
       'through every stage of life. He emphasizes preventive health, early detection, and customized ' +
       'treatment plans, creating a safe and supportive environment for all his patients.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc9',
        name: 'Dr. Ava Mitchell',
        image: doc9,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Dr. Ava Mitchell is passionate about promoting skin health and confidence through expert ' +
       'dermatological care. She offers advanced treatments for a variety of skin conditions while ' +
       'emphasizing preventive care and patient education to maintain healthy, glowing skin.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc10',
        name: 'Dr. Jeffrey King',
        image: doc10,
        speciality: 'Pediatricians',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Dr. Jeffrey King provides compassionate and attentive healthcare for children, from infancy ' +
       'through adolescence. He focuses on preventive care, growth monitoring, and the treatment of ' +
       'childhood illnesses, creating a friendly environment that puts both children and parents at ease.',
        fees: 40,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc11',
        name: 'Dr. Zoe Kelly',
        image: doc11,
        speciality: 'Gastroenterologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Zoe Kelly is committed to delivering specialized care in diagnosing and treating ' +
       'gastrointestinal conditions. She combines advanced medical knowledge with a compassionate approach,'+
       'ensuring that her patients receive effective treatments and ongoing support for optimal digestive '+
       'health.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc12',
        name: 'Dr. Patrick Harris',
        image: doc12,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Patrick Harris is an experienced neurologist dedicated to the diagnosis and treatment of ' +
       'conditions affecting the brain, spinal cord, and nervous system. He values clear communication, ' +
       'personalized care plans, and a supportive environment to help patients manage their neurological health.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc13',
        name: 'Dr. Chloe Evans',
        image: doc13,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Chloe Evans is devoted to providing high-quality, patient-centered healthcare. ' +
       'She focuses on preventive medicine, accurate diagnosis, and effective treatment strategies ' +
       'to ensure her patients achieve and maintain their best possible health.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc14',
        name: 'Dr. Ryan Martinez',
        image: doc14,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Ryan Martinez offers comprehensive gynecological services, emphasizing preventive care, ' +
       'early diagnosis, and personalized treatment plans. He is dedicated to creating a comfortable and ' +
       'trusting environment where women feel empowered to discuss their health concerns.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc15',
        name: 'Dr. Amelia Hill',
        image: doc15,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Dr. Amelia Hill is dedicated to helping patients achieve healthy, radiant skin through ' +
       ' tailored dermatological care. She specializes in treating various skin conditions and offers ' +
       ' preventive and aesthetic solutions to promote long-term skin health and confidence.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
]