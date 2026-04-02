// Write your code here
import {useState} from 'react'
import {
  BgContainer,
  MainHeading,
  SubHeading,
  MainImage,
  Description,
  CustomButton,
} from './styledComponents'

const ReadMore = () => {
  const [readMore, setReadMore] = useState(false)
  const onToggleReadContent = () => {
    setReadMore(prevValue => !prevValue)
  }
  const btnText = readMore ? 'Read Less' : 'Read More'
  const description =
    'Hooks solve a wide variety of seemingly unconnected problems in React that we have encountered over five years of writing and maintaining tens of thousands of components. For curious readers, we have prepared a detailed RFC. Hooks allow you to reuse stateful logic without changing your component hierarchy. Hooks work side-by-side with existing code so you can adopt them gradually.'
  const displayText = readMore
    ? description.slice(0, 383)
    : description.slice(0, 170)
  return (
    <BgContainer>
      <MainHeading>React Hooks</MainHeading>
      <SubHeading>Hooks are a new addition to React</SubHeading>
      <MainImage
        src="https://assets.ccbp.in/frontend/hooks/react-hooks-img.png"
        alt="react hooks"
      />
      <Description>{displayText}</Description>
      <CustomButton type="button" onClick={onToggleReadContent}>
        {btnText}
      </CustomButton>
    </BgContainer>
  )
}

export default ReadMore
