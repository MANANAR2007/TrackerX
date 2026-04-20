import axios from 'axios';
import { subDays, addDays, isAfter, min } from 'date-fns';

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const getWeightedStatus = () => {
  const random = Math.random();
  if (random < 0.50) return 'Interview';   // 50%
  if (random < 0.70) return 'Rejected';    // 20%
  if (random < 0.85) return 'Offer';       // 15%
  return 'Applied';                         // 15%
};

const generateRealisticDates = () => {
  // Up to 180 days ago (approx 6 months)
  const daysAgo = getRandomInt(0, 180);
  const appliedDate = subDays(new Date(), daysAgo);
  
  // Interview is randomly 1 to 30 days after applying
  const interviewGap = getRandomInt(1, 30);
  let interviewDate = addDays(appliedDate, interviewGap);
  
  // Capping future dates to today safely
  const today = new Date();
  if (isAfter(interviewDate, today)) {
      interviewDate = today; 
  }
  
  return {
      appliedDate: appliedDate.toISOString(),
      interviewDate: interviewDate.toISOString()
  };
};

export const fetchMockJobs = async () => {
  try {
    const response = await axios.get('https://dummyjson.com/products');
    const products = response.data.products;
    
    return products.map(product => {
      const { appliedDate, interviewDate } = generateRealisticDates();
      const status = getWeightedStatus();

      const job = {
        id: `${product.id}-api`,
        company: product.brand || 'Global Tech',
        role: product.title,
        salary: product.price ? product.price : 0, 
        location: 'Remote',
        status: status,
        platform: 'API Import',
        appliedDate: appliedDate,
        isBookmarked: false,
        tags: [product.category || 'remote']
      };

      // Assign interviewDate if status is Interview or Offer
      if (status === 'Interview' || status === 'Offer') {
        job.interviewDate = interviewDate;
      }
      
      // Optionally assign interviewDate to some Rejected ones (if they had an interview before rejection)
      if (status === 'Rejected' && Math.random() < 0.3) {
        job.interviewDate = interviewDate;
      }

      return job;
    });

  } catch (error) {
    console.error('Error fetching mock jobs:', error);
    throw error;
  }
};
