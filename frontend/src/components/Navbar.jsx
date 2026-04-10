import * as React from "react";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  Container,
  Avatar,
  Button,
  Tooltip,
  MenuItem,
  Badge,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Logo from "../assets/logo_ecommerce.png";

const pages = [
  { title: "Home", url: "/home" },
  { title: "Collections", url: "/collection" },
];

const settings = [{ title: "Profile", url: "/profile" }];

function Navbar() {
  const navigate = useNavigate();

  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [token, setToken] = React.useState(null);
  const [elevate, setElevate] = React.useState(false);

  const cartItems = useSelector((state) => state.Cart.cart);

  React.useEffect(() => {
    setToken(localStorage.getItem("token"));

    const handleScroll = () => {
      setElevate(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);

  const handleCloseNavMenu = () => setAnchorElNav(null);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  return (
    <AppBar
      position="sticky"
      sx={{
        background: "rgba(0,0,0,0.7)",
        backdropFilter: "blur(10px)",
        boxShadow: elevate ? "0 4px 20px rgba(0,0,0,0.6)" : "none",
        transition: "0.3s",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters>

          {/* LOGO */}
          <Link to="/home">
            <img
              src={Logo}
              alt="logo"
              style={{ width: "90px" }}
              className="hover:scale-105 transition duration-300"
            />
          </Link>

          {/* MOBILE MENU */}
          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" }, ml: 2 }}>
            <IconButton onClick={handleOpenNavMenu} color="inherit">
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
            >
              {pages.map((page) => (
                <MenuItem key={page.title} onClick={handleCloseNavMenu}>
                  <NavLink to={page.url}>{page.title}</NavLink>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* DESKTOP NAV */}
          {token && (
            <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" }, ml: 5 }}>
              {pages.map((page) => (
                <NavLink
                  key={page.title}
                  to={page.url}
                  style={({ isActive }) => ({
                    textDecoration: "none",
                    marginRight: "20px",
                    color: isActive ? "#ff6a00" : "white",
                    position: "relative",
                  })}
                >
                  <Button
                    sx={{
                      color: "inherit",
                      fontWeight: "500",
                      "&:hover": {
                        color: "#ff6a00",
                      },
                    }}
                  >
                    {page.title}
                  </Button>
                </NavLink>
              ))}
            </Box>
          )}

          {/* RIGHT SIDE */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>

            {/* CART */}
            {token && (
              <Link to="/cart">
                <Badge
                  badgeContent={cartItems.length}
                  color="error"
                  sx={{
                    "& .MuiBadge-badge": {
                      animation: "pulse 5s infinite",
                    },
                  }}
                >
                  <ShoppingCartIcon fontSize="large" />
                </Badge>
              </Link>
            )}

            {/* USER */}
            {token && (
              <Box>
                <Tooltip title="Account">
                  <IconButton onClick={handleOpenUserMenu}>
                    <Avatar
                      sx={{
                        bgcolor: "#ff6a00",
                        transition: "0.3s",
                        "&:hover": { transform: "scale(1.1)" },
                      }}
                    />
                  </IconButton>
                </Tooltip>

                <Menu
                  anchorEl={anchorElUser}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  {settings.map((setting) => (
                    <MenuItem key={setting.title} onClick={handleCloseUserMenu}>
                      <Link to={setting.url}>{setting.title}</Link>
                    </MenuItem>
                  ))}
                  <MenuItem
                    onClick={() => {
                      localStorage.removeItem("token");
                      navigate("/");
                    }}
                  >
                    Logout
                  </MenuItem>
                </Menu>
              </Box>
            )}
          </Box>
        </Toolbar>
      </Container>

      {/* 🔥 Animation CSS */}
      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
          }
        `}
      </style>
    </AppBar>
  );
}

export default Navbar;