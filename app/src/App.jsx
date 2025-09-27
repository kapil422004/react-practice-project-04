import { useEffect, useState } from "react";
import styled from "styled-components";
import SearchReasult from "./components/SearchReasult/SearchReasult";


 export const BASE_URL = "http://localhost:9000";

function App() {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [selectBtn, setSelectBtn] = useState("all");



  useEffect (() => {

      async function fetchFoodData (){
    setLoading(true);

    try {

          const response = await fetch(BASE_URL);
    const json = await response.json();
    setData(json);
    setFilteredData(json);

    setLoading(false);
      
    } catch (error) {
      setError("Unable to fetch data.")
    }
  };




  if(error) return <div>{error}</div>;
  if(loading) return <div>Loading data...</div>;

  fetchFoodData();

  }, [])


  
  function SearchFood(e){
    const searchValue = e.target.value;
    console.log(searchValue);

    if(searchValue === ""){
      setFilteredData(null);
    }

    const filter = data?.filter((food) => 
    food.name.toLowerCase().includes(searchValue.toLowerCase())
  );
setFilteredData(filter);
  }

  function filterFood(type) {
     if(type === "all"){
      setFilteredData(data)
      setSelectBtn("all")
      return;
     }

    const filter = data?.filter((food) => 
    food.type.toLowerCase().includes(type.toLowerCase())
  );

  setFilteredData(filter);
  setSelectBtn(type);;

  }


  return (
<>
    <Container>
      <TopContainer>
        <div className="logo">
          <img src="/images/logo.png" alt="" />
        </div>
        <div className="search">
          <input onChange={SearchFood} placeholder="Search food..." />
        </div>
      </TopContainer>
      <FilterContainer>
        <Button $isSelected={selectBtn === "all"} onClick={() => filterFood("all")}>All</Button>
        <Button $isSelected={selectBtn === "breakfast"}onClick={() => filterFood("breakfast")}>Breakfast</Button>
        <Button $isSelected={selectBtn === "lunch"}onClick={() => filterFood("lunch")}>Lunch</Button>
        <Button $isSelected={selectBtn === "dinner"}onClick={() => filterFood("dinner")}>Dinner</Button>
      </FilterContainer>

    </Container>
    <SearchReasult data={filteredData} />
</>
  );
}

export default App;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;
const TopContainer = styled.section`
  height: 140px;
  display: flex;
  justify-content: space-between;
  padding: 16px;
  align-items: center;

  .search {
    input {
      background-color: transparent;
      border: 1px solid red;
      color: white;
      border-radius: 5px;
      height: 40px;
      font-size: 16px;
      padding: 0 10px;
      outline: none;

    &::placeholder{
        color: white;
      }
    }
   
  }

  @media (0 < width < 600px) {
    flex-direction: column;
    height: 120px;
  }

`;

const FilterContainer = styled.section`
  display: flex;
  justify-content: center;
  gap: 12px;
  padding-bottom: 40px;
`;
export const Button = styled.button`
  background-color: ${({ $isSelected }) => ($isSelected ? "#e32d2d" : "#ff4343")};
  outline: 1px solid ${({ $isSelected }) => ($isSelected ? "white" : "#ff4343")};;
  border-radius: 5px;
  padding: 6px 12px;
  border: none; 
  color: white;
  cursor: pointer;
  &:hover{
    background-color: #e32d2d;
  }
`;

