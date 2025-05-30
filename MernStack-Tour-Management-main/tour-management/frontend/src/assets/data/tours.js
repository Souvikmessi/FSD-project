import tourImg01 from "../images/tour-img01.jpg";
import tourImg02 from "../images/tour-img02.jpg";
import tourImg03 from "../images/tour-img03.jpg";
import tourImg04 from "../images/tour-img04.jpg";
import tourImg05 from "../images/tour-img05.jpg";
import tourImg06 from "../images/tour-img06.jpg";
import tourImg07 from "../images/tour-img07.jpg";

const tours = [
  {
    id: "01",
    title: "Westminister Bridge",
    city: "London",
    distance: 300,
    price: 50000,
    maxGroupSize: 10,
    desc: "London is a vibrant global city known for its rich history, iconic landmarks, and diverse culture.",
    reviews: [
      {
        name: "Souvik Modi",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg01,
    featured: true,
  },
  {
    id: "02",
    title: "Bali, Indonesia",
    city: "Indonesia",
    distance: 400,
    price: 45000,
    maxGroupSize: 8,
    desc: "Bali is a tropical paradise renowned for its stunning beaches, lush landscapes, and vibrant spiritual culture",

    reviews: [
      {
        name: "Ritekesh Raj",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg02,
    featured: true,
  },
  {
    id: "03",
    title: "Mumbai, India",
    city: "India",
    distance: 500,
    price: 29999,
    maxGroupSize: 8,
    desc: "India is a captivating country known for its golden temples, delicious street food, and pristine islands.",
    reviews: [
      {
        name: "Utsav Mishra",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg03,
    featured: true,
  },
  {
    id: "04",
    title: "Beautiful Sunrise, Thailand",
    city: "Thailand",
    distance: 500,
    price: 29999,
    maxGroupSize: 8,
    desc: "Thailand's sea beaches are famous for their crystal-clear waters, soft white sand, and vibrant tropical scenery.",
    reviews: [
      {
        name: "Utsav Mishra",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg04,
    featured: true,
  },
  {
    id: "05",
    title: "Nusa Pendia Bali, Indonesia",
    city: "Indonesia",
    distance: 500,
    price: 54999,
    maxGroupSize: 8,
    desc: "Nusa Penida, Bali, Indonesia is a breathtaking island paradise known for its dramatic cliffs, turquoise waters, and unspoiled natural beauty.",
    reviews: [
      {
        name: "Rudra Prakash",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg05,
    featured: false,
  },
  {
    id: "06",
    title: "Patna",
    city: "India",
    distance: 500,
    price: 19999,
    maxGroupSize: 8,
    desc: "Patna is the capital city of Bihar, rich in historical significance and located on the banks of the Ganges River..",
    reviews: [
      {
        name: "jhon doe",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg06,
    featured: false,
  },
  {
    id: "07",
    title: "Holmen Lofoten",
    city: "France",
    distance: 500,
    price: 99999,
    maxGroupSize: 8,
    desc: "France is a culturally rich country celebrated for its historic landmarks, exquisite cuisine, and world-renowned art and fashion.",
    reviews: [
      {
        name: "Swastik Singh",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg07,
    featured: false,
  },
  {
    id: "08",
    title: "Snowy Mountains, Thailand",
    city: "Thailand",
    distance: 500,
    price: 29999,
    maxGroupSize: 8,
    desc: "Thailand is a captivating country known for its golden temples, delicious street food, and pristine islands.",
    reviews: [],
    avgRating: 4.5,
    photo: tourImg03,
    featured: false,
  },
];

export default tours;
