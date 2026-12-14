import { doctors } from '../data/siteData';
import image1 from '../../assets/img/team/1.jpg';
import image2 from '../../assets/img/team/2.jpg';
import image3 from '../../assets/img/team/3.jpg';
import image4 from '../../assets/img/team/4.jpg';
import image5 from '../../assets/img/team/5.jpg';
import image6 from '../../assets/img/team/6.jpg';
import image7 from '../../assets/img/team/7.jpg';
import image8 from '../../assets/img/team/8.jpg';

const images = [image1, image2, image3, image4, image5, image6, image7, image8];
const fallbackDoctors = doctors.map(([id, specialty, name, degree], index) => ({
  id, specialty, name, degree, image: images[index % images.length],
}));

const specialties = ['Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology', 'General Medicine'];

export async function fetchDoctors(signal) {
  try {
    const response = await fetch('https://dummyjson.com/users?limit=12&select=firstName,lastName,image,company', { signal });
    if (!response.ok) throw new Error('Doctor directory service is unavailable.');
    const data = await response.json();
    const apiDoctors = data.users.map((person, index) => ({
      id: person.id,
      name: `Dr. ${person.firstName} ${person.lastName}`,
      specialty: specialties[index % specialties.length],
      degree: person.company?.title || 'Consultant',
      image: images[index % images.length],
    }));
    return [...apiDoctors, ...fallbackDoctors.filter(doctor => Number(doctor.id) >= 13)];
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    return fallbackDoctors;
  }
}

export async function fetchDoctorById(id, signal) {
  const doctors = await fetchDoctors(signal);
  return doctors.find(doctor => String(doctor.id) === String(id)) || null;
}
