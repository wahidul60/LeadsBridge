import React from 'react'
import Container from './Container'
import Flex from './Flex'
import Image from './Image'
import logo from "../assets/Logo.png"

const Navbar = () => {
  return (
    <div>
      <Container>
        <Flex>
            <div>
               <Image src={logo} alt="logo"/>
            </div>
            <Flex></Flex>
        </Flex>
      </Container>
    </div>
  )
}

export default Navbar
