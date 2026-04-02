// Style your elements here
import styled from 'styled-components'

export const BgContainer = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-color: #ffffff;
`

export const MainHeading = styled.h1`
  font-family: Roboto;
  color: #1e293b;
  text-align: center;
  font-size: 23px;
  font-weight: bold;
  margin-bottom: 0px;
`

export const SubHeading = styled.p`
  font-family: Roboto;
  color: #334155;
  text-align: center;
  font-size: 18px;
  font-weight: bold;
`

export const MainImage = styled.img`
  height: 375px;
  width: 500px;
  align-self: center;
  @media (min-width: 320px) and (max-width: 425px) {
    width: 300px;
    height: 250px;
  }
`

export const Description = styled.p`
  font-family: Roboto;
  color: #334155;
  text-align: center;
  font-size: 18px;
  max-width: 500px;
  text-align: justify;
  align-self: center;
  @media (min-width: 320px) and (max-width: 425px) {
    max-width: 300px;
    font-size: 16px;
  }
`

export const CustomButton = styled.button`
  height: 32px;
  width: 100px;
  border: 1px solid #1f81ff;
  color: #ffffff;
  background-color: #1f81ff;
  font-family: Roboto;
  font-size: 15px;
  cursor: pointer;
  align-self: center;
  border-radius: 5px;
  font-weight: bold;
  margin-bottom: auto;
`
