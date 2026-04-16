import { Link, useLocation } from 'react-router-dom'
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Link as HeroLink } from "@heroui/react"

export default function Header({ favCount }) {
  const { pathname } = useLocation()

  return (
    <Navbar isBordered radius="none" className="bg-white border-b-1 border-[#dedad4]">
      <NavbarBrand>
        <HeroLink as={Link} to="/" className="font-bold text-inherit uppercase tracking-tighter text-lg">
          Countries
        </HeroLink>
      </NavbarBrand>
      <NavbarContent justify="end">
        <NavbarItem isActive={pathname === '/'}>
          <HeroLink 
            as={Link} 
            to="/" 
            className={`text-sm ${pathname === '/' ? 'text-[#1e40af] font-medium' : 'text-[#6b6760]'}`}
          >
            Explorer
          </HeroLink>
        </NavbarItem>
        <NavbarItem isActive={pathname === '/favorites'}>
          <HeroLink 
             as={Link} 
             to="/favorites" 
             className={`text-sm flex items-center gap-1 ${pathname === '/favorites' ? 'text-[#1e40af] font-medium' : 'text-[#6b6760]'}`}
          >
            ♥ Favoris
            {favCount > 0 && (
              <span className="bg-[#c0392b] text-white text-[10px] px-1.5 min-w-[16px] h-4 flex items-center justify-center">
                {favCount}
              </span>
            )}
          </HeroLink>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  )
}
