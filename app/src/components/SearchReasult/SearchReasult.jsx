import styled from "styled-components";
import { BASE_URL, Button, Container } from "../../App";

function SearchReasult({ data }) {
  return (
    <FoodContainer>
      <Container>
        <FoodCards>
          {data?.map(({ name, text, image, price }) => (
            <FoodCard key={name}>
              <div className="food_image">
                <img src={BASE_URL + image} />
              </div>
              <div className="food_info">
                <div className="info">
                  <h1>{name}</h1>
                  <p>{text}</p>
                </div>
                <Button>${price.toFixed(2)}</Button>
              </div>
            </FoodCard>
          ))}
        </FoodCards>
      </Container>
    </FoodContainer>
  );
}

export default SearchReasult;

const FoodContainer = styled.section`
  background-image: url("/images/bgimage.png");
  min-height: calc(100vh - 210px);
  background-size: cover;
`;
const FoodCards = styled.div`
  display: flex;
  flex-wrap: wrap;
  row-gap: 32px;
  column-gap: 20px;
  justify-content: center;
  align-items: center;
  padding-top: 80px;
`;

const FoodCard = styled.div`
  width: 340.0000102519971;
  height: 167.00000530481248;

  width: 348px;
  height: 167px;
  opacity: 1;
  border-radius: 19.45px;
  border-width: 0.66px;

  background: radial-gradient(
    90.16% 143.01% at 15.32% 21.04%,
    rgba(165, 239, 255, 0.2) 0%,
    rgba(110, 191, 244, 0.0447917) 77.08%,
    rgba(70, 144, 213, 0) 100%
  );

  border: 0.66px solid;

  border-image-source: radial-gradient(
      80.38% 222.5% at -13.75% -12.36%,
      #98f9ff 0%,
      rgba(255, 255, 255, 0) 100%
    ),
    radial-gradient(
      80.69% 208.78% at 108.28% 112.58%,
      #eabfff 0%,
      rgba(135, 38, 183, 0) 100%
    );

  backdrop-filter: blur(26.368392944335938px);

  display: flex;
  padding: 8px;

  .food_info {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: end;
  }

  h3 {
    margin-top: 8px;
    font-size: 16px;
    font-weight: 500;
  }

  p {
    font-size: 12px;
    margin-top: 4px;
  }

  Button {
    font-size: 12px;
  }
`;
