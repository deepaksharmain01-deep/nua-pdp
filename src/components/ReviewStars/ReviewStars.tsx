interface Props {
  rating?: number;
}

const ReviewStars = ({
  rating = 4.5,
}: Props) => {
  return (
    <div>
      ⭐⭐⭐⭐⭐ ({rating})
    </div>
  );
};

export default ReviewStars;