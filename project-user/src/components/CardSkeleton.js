import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css';
import "../assets/css/styles.css";

const CardSkeleton = ({ cards }) => {
  return (
    Array(cards)
      .fill(0)
      .map((_, i) => (
        <div className='pro' key={i}>
        <div className="pro-container" key={i} >
          <Skeleton width={250} height={200} />
          <div className="des">
            <Skeleton width={250} height={30} />
            <Skeleton width={250} height={20} />
            <Skeleton width={30} height={30} />
          </div>
        </div>
        </div >
      ))
  );
};

export default CardSkeleton;