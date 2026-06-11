import { useEffect, useState } from "react";
import api from "./services/api";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ProductGrid from "./components/ProductGrid";
import ProductModal from "./components/ProductModal";
import Pagination from "./components/Pagination";
import Loading from "./components/Loading";
import Error from "./components/Error";
import CartDrawer from "./components/CartDrawer";
import formatRupiah from "./utils/formatRupiah";

import "./App.css";

function App() {
  const [products, setProducts] =
    useState([]);

  const [categories, setCategories] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("all");

  const [cartCount, setCartCount] =
    useState(0);

  const [
    selectedProduct,
    setSelectedProduct,
  ] = useState(null);

  const [currentPage, setCurrentPage] =
    useState(1);

  const productsPerPage = 8;

  useEffect(() => {
    fetchData();
  }, []);

  const [cartItems, setCartItems] =
  useState([]);

  const [showCart, setShowCart] =
  useState(false);

  const handleCheckout = () => {
  if (cartItems.length === 0) {
    alert("Cart masih kosong!");
    return;
  }

  const total = cartItems.reduce(
    (sum, item) => sum + item.price,
    0
  );

  alert(
      `Checkout Berhasil!
      Total Item: ${cartItems.length}
      Total Harga:
      ${formatRupiah(total)}
      `
    );
  setCartItems([]);
  setShowCart(false);
};

  const fetchData = async () => {
  try {
    setLoading(true);

    const [productsRes] =
      await Promise.all([
        api.get("/products"),
      ]);

    const translatedProducts =
      productsRes.data.map((product) => {

        const productMap = {

          "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops": {
            title: "Tas Ransel Eiger Adventure",
            category: "Fashion Pria",
            image: "data:image/webp;base64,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"
          },

          "Mens Casual Premium Slim Fit T-Shirts ": {
            title: "Kaos Premium Pria",
            category: "Fashion Pria",
            image: "data:image/webp;base64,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",
          },

          "Mens Cotton Jacket": {
            title: "Jaket Katun Pria",
            category: "Fashion Pria",
            image: "https://th.bing.com/th/id/OIP.6Xb4fSrI1pXe9VGsqH9FpAHaHa?w=206&h=206&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "Mens Casual Slim Fit": {
            title: "Kemeja Casual Pria",
            category: "Fashion Pria",
            image: "https://th.bing.com/th/id/OIP.ymfuzHtqjtpRB5p82UBRvgHaHa?w=177&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet": {
            title: "Gelang Perak Bali Premium",
            category: "Perhiasan",
            image: "https://th.bing.com/th/id/OIP.WlYHUTNUqkUWRtLCwMWuWgHaHa?w=200&h=200&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "Solid Gold Petite Micropave": {
            title: "Cincin Emas Premium",
            category: "Perhiasan",
            image: "https://th.bing.com/th/id/OIP.tDyFgmUtC4wLKq9TymlFDwHaHa?w=185&h=185&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "White Gold Plated Princess": {
            title: "Kalung Emas Putih Elegan",
            category: "Perhiasan",
            image: "https://th.bing.com/th/id/OIP.NMmmXS6EEHgisWLNPN_YKgHaE6?w=286&h=189&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "Pierced Owl Rose Gold Plated Stainless Steel Double": {
            title: "Anting Rose Gold Modern",
            category: "Perhiasan",
            image: "https://th.bing.com/th/id/OIP.ul8_9ulzeovF9oACtHDA0QHaHa?w=177&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "WD 2TB Elements Portable External Hard Drive - USB 3.0": {
            title: "Harddisk Eksternal WD 2TB",
            category: "Elektronik",
            image: "https://th.bing.com/th/id/OIP.Ofq0MnTgvJ7Y-g-R1fZfTwHaHa?w=194&h=194&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s": {
            title: "SSD Internal Sandisk 1TB",
            category: "Elektronik",
            image: "https://th.bing.com/th/id/OIP.E-tgMzLv1aepnAbZPgURbAHaHW?w=203&h=202&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III": {
            title: "SSD Silicon Power 256GB",
            category: "Elektronik",
            image: "https://th.bing.com/th/id/OIP.8N-pr_zpccA9CArcB7t9jgHaHa?w=174&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive": {
            title: "Harddisk Gaming WD 4TB",
            category: "Elektronik",
            image: "https://th.bing.com/th/id/OIP.MaKog9I4rXyB1XuJjE6PDQHaHa?w=171&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "Acer SB220Q bi 21.5 inches Full HD IPS Ultra-Thin": {
            title: "Monitor Acer Full HD 21.5 Inch",
            category: "Elektronik",
            image: "https://th.bing.com/th/id/OIP.wnoQ3YOJBQfiV9gqwjP11wHaGK?w=179&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor": {
            title: "Monitor Gaming Samsung Curved",
            category: "Elektronik",
            image: "data:image/webp;base64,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",
          },

          "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats": {
            title: "Jaket Outdoor Wanita",
            category: "Fashion Wanita",
            image: "https://th.bing.com/th/id/OIP.0CaqlHgd8e-JFhN4Px1ZYAHaHa?w=206&h=206&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket": {
            title: "Jaket Kulit Wanita",
            category: "Fashion Wanita",
            image: "https://th.bing.com/th/id/OIP.neNFDR77wWhZyojCQzQ5PAHaHa?w=217&h=217&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "Rain Jacket Women Windbreaker Striped Climbing Raincoats": {
            title: "Jas Hujan Wanita Outdoor",
            category: "Fashion Wanita",
            image: "data:image/webp;base64,UklGRjAmAABXRUJQVlA4ICQmAAAwhwCdASrOAM4APp08mEkloyIhLzXNqLATiWMAyUSday+5AtDMwDXCL/vm8i8x+PkSlH3n/p/A/y3fV/3n0PMTfZ5qNeDedT/D7+fmbqNYv/8Ptlrg+gvf5/ieb/2w6Sf+z4snrHsG/qn1if9vytftfqKeXP7NP3X///uw/uMo5angtyiReYfjg7F1Fa8dlfNjKk94kzOsh/9Oml8oZ3K3va2AZ8aZjnc3YjzVjdpHeAHd9+Ln5A7B3sLJtk1cJK3ig/OqJsKYGqwps7C9fiEpMBNFG5dANOIMxMal5pYQcZX9gUELmwSB9u05cOMPsE5HqsEljVGxfTUAQV43EXvY5bXP2rDFDLU0jqYhsgwhrtzULyFUYEOGEgKUyuYo08lW5v7G3DX42WLoI2fjCdOcnNy0tp4BBghzwIOUd5yIRK9W+Zn9Jp+sFrhSPQKg5UdL3HxETPWaJAE1EAZVcU5LI1c8qIv5B2j104gTZhUneMygmc7vSaaIzbf95TDuXgqoz2g550a/kkr3Lw5NtzIfp97Au3I/ID2dKXo6aioK/uaQtMXU3mZ27l7aCbXaVAPfXPQ5onvDYUildBQySfJXoeWg8k0xtSdclSF6MFFUE4iLbTfBQsQYgIoP8asCphOwDi2jfmiH7wKH3bhOHn/S5KidDd+DzwR/t8M9j5kr4w7UBmpH2AsuIITBM4aHsrWZOvvNL8PbB4PBILh1qa8mm8nnyGeGWY0e0HKrhLaoVb1Cbh/Q8cH0qkPdjI7/UmfFcDzYJT7lPKehbfcmWqwtOskAJZ++5+GG3Nlhl5Rabc9FovHESt09dGwFILIZrzVpekkA9bzRjAh0hGGtdPu+GRRe3aDm3oGJ+ahn0dqgjsb5hAntQ8/sBUvfebPCGH6gMbu+VMKpTnTVXY+fLLLqC3Izf06r1fK/2bUt22NZHuiMb5XjAl8ZnHNdev9TCjGJAGYGA5DfAs1lKYa0V8JYSm/lEZ1+oVBl00LnJTKSMIka4q0S39V2AwvBFGahZKpaKDRvt625Q+eHC0eQK4Wp729j3BsIpeCz0wDwCOlNGBsr7QdwlY5zqGUAyaJwy5QJ8ox/3mYWBch2ibxsN05Ew9gQtKdpm+42anuzF3HtZYO9TzdCGd6q3Y1+gYJ5yXhVzUzBckqKP3kSBFrTYVjTrBZlEd2gob1T+Y60b3XvCStZNZt/7YJ75OnRMG8bBwhb3fFF0ChHE4aDTK3rQndWb2XDW2gy7VCDQimte9FU5oZ/TAVcJXxdJqH9ToKKPdHWeD5wCjGVLLJoJldIHgLEbugPAEXrNgAlEsZWi4kZrYWezkw9kyYM/cCznguGhZcX2vIIpo2h727eeVjegLdZ9pd1L28le2YijagcSakVUJorQwCVRaojzgqXKuH+GkjJRmILgngReXFcTATkdqphOBAHrxoxevlNwgcPieZZaisAAP6aY0zArqOoy0PEG55+F7PShK/fyEoBk041X3QWtquC1DXpkclFFt2bLBwSl3ZXoqCR64yRSAV/sLVtyUfGKhortCwnLOwVp/7xel7HDhUC7uZJG71Mq6fCflkFUuScNbjfwGCi+OggrxwQs2H2w8o/UndPFMVEg0PGLne9El5mptcPFgxBJSNmHYP2gFGRXtZRXc/PvIiMeWf9YSVn4enzBpHFB5uuHuA1ibg5tIz8JZ/fkLGD0X+o9A5ah6VeioETmKYN0ytVbcW7l1Jq1FTiSUYUi2qkX/3mXi036jr1fENClMVeFKgBX9HdG7lnGc8xHdHwfg6p4LmGaX9DsQbXKWz4fLY20UdibVuJHI48nB37HpJLmnGjuTXcBMnHsaR+la8bfawdQKPtFa8YxO6IRx04u9sWWNMpwVKdF/sgPAhfJeVts9UueWaRdE0OIxrd9JUW+taBgHBsWa3QjIOMhmW+6x/EKpSGnWlFV3jlPrtI0ew+gWSA0OjzL8OFyEil6hY0KwU6V9LXEKCgvwJEA8ew3O/b/wnWf0EZv5ME/fh8k4iyHV18c3rqubcSXV+3wxOCwwKqBJUYJvUQoXthy12mLOHx8fcXKwdQk15urAT7oohFK3LDI4aDOvp53PxD5bKZ0VSNwitVueaJiA4NbF3J66t3YEGBWIpeffc6iXlAc34FIfa2n8YKLC6x5TS1xgyCeBx2NaSw9p9iyPz0WhosTXs8N8Gf26s62Cp+oGHG+PAy/gXJsaEN6Rsb6utGCTpAdTeN7yaA6a702rbZMBlPpyp6xQbn2a0SkuhtEA/hces2uts00PLwiyvO82/yGN547IkV41mAzsKbAtQjt7TLAvGCUM7bYcmFMwRFLyVG/fU1HU5wUnbJMsvY0ryjsjJe6+B3sLVPdzi62HIySgoPrWzMXR7eVXhCHRHjgOVnwTunuBnTqDE8eqbeDmJ/tGjVW2gDCjiuaKD6VvuF+PqU/nH7Za68jHQFnxc8Dk1YqkphpVxeOJwSkff89ANrDUSRW61/iQ3/07kU2s3c/+cZO8b92BJKz9xtUFY+yWdNRSxZ/K8O3r6Fyurxfd5dHWfwgfldWq4SVTphMeA0ZPit/rAacNESe2Xuy60MPYKS3AgSfcoEiJKiJR6fqO/dLtu6EXGQ8Qr1+3a5jf6bR2wkHmWfsRhON6ceYMD6lyECKKs0viiRjfTH16+K1ntyUmjDHyS5CSXfcAFSTDWuIpiXe0z+SV8dc7TKFKHV1TukQPlNXfDqL8iQ82Zhxf4SoZWfxHbYGN5BM/WOYZwzjtaY+rjwR9hDdoXoKAZzJ+peXQ9y5XfY6id0Ja7PTYI7eFS34bD4ddtB3T6fEmgU2M4LxHawixaN43RW4ozGkcDMi1+uNULkVrJ0/EQuNsxSL3Ch+KW0RC8oTSTUBGV0cQr7wqdb7eQkXyoQSxe7vMBmZIE+dD5Ii8/u1W9LyuQADj7myXZDF1MQnkoX+1VwR6DK5x1QHLjAnAGHNx02wLO9mFNB9NYmVIh8dXBooNtmsRPd+v5X6nwhPfI1EZgq7T0fm9fVTy7QGuXJ1Jx9xzhk121IAfIfQzdc2AROX278D95NViMmiX3y7e6TuUyu+is46pwYdlVBn/oCzz0YRBHhCmPfp6ubnKN1374PyUoDVA1rRzy+Mo6CquWoN9W7R+9uKKvJWGju35tHwfGKFfi7ejjZ8nzQzA4g49DJWrD1LWCoblDA6ars2rjgE5UYNpwSmGvxSM/CMfX+oj5Bsbcxr6ELyuqnCDfDklXCFZi76qVMbxBCf6URPppmN2y3nXF9B6+OSiLW2/W3OFyA4KYPRL6s0j/pnV8D7l+dzX2MQCl9f88PwSotHOj9bvVMdBIhODN4CPZFmV07z9s9AEZqluZXDpM4/0YULvi3dJsGEWP2UjLTDRCnToa5beZ4vHhD2h6eTqR8IGx097TV84phkteHAm+BoncKFtiwaQLGHTNcrJmEJd6iO8Ydfxu4lOnv3XGV6HpB3Toxr9PH0c2mb+OUlWNAMvmlbsbRx2hTpSpaqJAcaNO03yVieEpDNx1fTYRe76y6NoR+ZnCfXlAAT5ssAyfK++WH5YfxRdYFmm67v/c1tohknRf4ilgZ3jZGrXpY4IuTFxLhg3do3yc30+dahTo9D0bE9UlHEo5BjbBiudut+tae70CieCo1RfW1+jehxwER/RuSXQHp9awX86pI33pQi3wvtBq2YQ3HluDVtDKIf/3PTy/93Ut7ad+0AYdB0VSrHy0ZM3cfb0pWSkN+ot4+0tPvN/RGa9oC9HQYozvvmAKby6YsHDRXo8xqxfcziRSuhx2ofgIAx4JoZ/1NskNFJvzg0sxwfg6ZNVD2ku2Bn16f1EBi5O8Av1Y6ktpkorEo487TgN9NqvHjbQwpvv8tJ+z29jF1Oij052eIo2CaLs2hWcjNS5FvllL4cD5GlSi5EeOUPLBmFDBsVnzn4SCWyiB1P2Zt4fmq2qFzQv7fUsbLd/Nc5OFCrOYco21KQxpBswGs3a4TPAM8q3eVwKlLuplUZmGSMQa2GvjskoH3VV60oLpnhjIQO6MyqPyYzqSNVFTd2Ca/wzydbI/BbW8gHmyho/oMWLQtxmMA3mVAEtLNYMt2oDWBbPM8xBwfK/fledthcpES4psZRIJL4R/5RzOubC2+xOUxCz0bsQu390lrs8h7AE8CEOiIo/Yt5KnsFYzUbjv+6rFmDgn1Lk8p5rzR82Aw+C9ffoTYKbbxkklc73Gtm2vGlq3hG7ECGk67UWXLhJ2Glc1l4gFOFZ39wfvjXrFnHbe6gBIyTKTV7kv0URcpqyeSss+8fR61TAyTL+653fgvPYpsPQ9f/T4WjHy5ykReke/q3UPEx+F0V186GPmR/+IxcAEsE1p32BouFYD9EU8KxsCA4WClzv+Oeu74WtfQC3lBU0d4muwLec1nAcQVRIYMWOu7wCj0upetlXRB8yMkw7QS30ns7AlgfEKSHQYd95INwPh3qM1KGfm9VvFv1yhKG0wQKliXDb8PZc/zd0lOqTM63Rj8kRwktGqJzluoIEaja/Kbu2KW5eDZj2HSWlNB7DQ77FExXyURgMv/c5jpBGHMwt3S1TAQ5+M2TE5oyPdfH2LmzOurvYVOWQVdiGQlu877jNOqzgToGU1RsKD7+XKA2iAKHeJEFpnMGWUWY4o5fBEJ0Z1t8sDbXZK8H4V/GY7huA6Ze8RLIxMzTsysWgS0aJNbAU/GA47mF1S/dFNdtEW/Fk4JsDW40wr5i/64mZk11colGfsHIZv1M+V5WNsgwalNLdnuF64T/NwEBuRLpX7rXVZPe6KU2W5PoIcyPjuv4b5c6/F7FWLog/3ipm+8IS2A5tWDXJ6FjD+wEmpva7qOtlTCsiQrHwvgDMyb9tmGXcp7zI6uNso9xnroReA0EYYPP5O+fSzO5OlwAisCoovbuxG9+dXAtuEdQlM0y+lbPVn0WJR19aRGbF8Q0PEjB1BUCPhens/qK8xeNJuAFEh2K4syC/MkVf67mJRhbQJ9oqFrz2cz0zk7sYrlOCkhW/eXObJVoar7fmvr1WpaIBN/zdD3sbDZ+ZyyF2FBNV9aGe3hS5wNYl05KsYhWniZbht5pvYV7zSNzboKeOPF+CoU2DmIR4yGEvckpxxj/RAFNTUz6ePSLMK2t5bmulxTH9BkmI7imNCHV6GVqWQ2Z678ggvGWjHDWyvP7aOxzYgwk+ic7kh7tgWlxidq1c6PUKa7SxjxpYrLWI+eartLwdVKpRSVnuq5w58SG48p09N46//t2NjUscar/OzsVcYXFF4e4al0h8dUhEBfHfvagi410VpPje/iEjwNY5sY2RWfPX1Ig4dlLo9XpJ0Wf0avRiaD8Vt/6BYpIuLQwLocwTsvGtxRIWh+kX+dYhdV9nIWM1blbELjW10m/7RL+u7OypyYw1IphtFd1sMcOQlM5D06D0QlJZAgUx3VHtqt+H5YsA8nVVtKjZeEYtCkku3ux1NYXNKjUKd99JOfS3R0PxPMKHiU8k4sQQU3wECzXC6UJu2oYg6CBqiPNdudFZNIk+Hb4MrFKigvgZTzD5mBUqKHn30YmyTcWf6uErQ+EU+AV3BU9znOss89eQ9aYoCcYwzkceFTAR34SCiSBxiWRQnMFSn+jTauUXUK+OxZVnq5RnHD7Aa9RXhtDUmRbr8b8hDVBphN65cRaX+svzi9QfsfmQoUwaaSBRemb27EjFTQ3yioo6yQ/mVUL2q2xopnYaamAFl3495bC6uY1EYO8in4RrB1pjfY0FC9f4qQ4WTibtS1I1bd+pPLPmVHbMnH1Alj8u/UXo1nSUNgO3kxIcYjp00XruHFrSX/ZtfEaXavH4y3CYBtHcmLe8Rc9Hoppc/qtIUtRoYDjW4lM00BCkkYOSiiUz/mtA3575wqnyTBBMJFDKMWE3KNMicCliSm0JPYzg/GFm20BiQJXfRyRqsqJYaISVuNlbgAo/20BxR9xobCoviLYBX413LCUf5JkT4q9TtB2fxHRn0T6UazUEs6YKwlMHgZoHw9xQurD9jqLx42q7p2XbbbqR76QBJ37RFNmm1d8HLqlaByqZ8qLc2ppLql1f/hqUpRtvy+EDZP5GNH9G70wkQ+qfUC50odQ5RNCXR+lBU/J6Skt5Y4qz1ErRix96cavkRUe5nU/3nmu4GFO7vyx+7hD2/ximAL6uZFMRyWRLymOuhVFtTSGCoXDp6tX1IyOLoCJQR4m5cFNvCdME7ihI/VyMJjTEmlG8ejA39nfMbIPPCPBwNbMEBBLCIr7WOUjmOKtIITnw+JKFxE1oPDSMg4vE0xt3oTWnMlKWYxzQNgaqfEjNP1lf8dtknvrx1GGtGUUKUhvaFN/1XMb1X7Hg7hjaYoD9b6iPhCMNpVoZSc+/6e0dMd/ZMFCZ21/S0a//rZeq8IzPS4VgJ33bus7vcGR+A13+6GlCqXnL0IcS1kaMGqbeRefkYKMIjrCQBayBf83QIWnk8yOkX+Oim5RJKNRRP2jWsLUHC3e4AXTpUcLb0eTVb4z4xJ5R/AKhmATRXbc/OcV7WRxHLwmlPBVeaji4I+ZzghPQLqNTv4BGcEeCLqqrb16h6mRq7BMfAiqUgPO0PIT4R108plkLCtBIfeYEMtaI2Ddh/tQ0rT5MD1IgCdJoOvgPtJRxtIBHwK5zmdcaUCxpqpVkUdEdVEmGvGMArthzMD21wLB0YRttMgSecLAoX4WNiw9LEJU1/nA2kl0yjh5Xki2B496VnZDeqpwvaMB4n5HpN+/ybyFz9nGzxCJayd3oZwhi6/++BbFlIpbpywtfBWsWVqm7Boo0toNL2soLYSGHcdhT5CR8KSiikGdqFOPipD3pH7UOdda5ZdCawZchIYG6NAOWjuB8G9gRmgTRrglCwkD4tih760ofopRRsYCIyGi2TUSr6vN/1bVyEilGazH/ZVEVr0CcxERqyMPfXIaGA9kQrj89ICAswHGGr10C64Yx8VDh1ozXookaxIVmRzkAGTCHEkftR8vjidpLjJPjWrCTzwbi/CYmlSd8QmeaDC9Y7ke7qqXjp5JI88heRSK8YwIn0XC3Mn9yVqc7mLEfhnU1vSHIXxzjnsHOl0YpV9hXiKnREwvKY6g+HFtSBE5jiPS6ET5PrZtR/FCRchhf3V59JDg3MJhdEbqf8Sh63voShW1jpR9RxGTT3/J1bBpHvY06IbvM2IQ3Yxk2Uf4evwCxRe5mqVro05o3HCWGJsOTUa12vp+TO95irMkT8m1xTLQL5lyQFRhC+3ByEW48vjxnvwXryCB6Vvj6iTSNmfK11B8hZUMW7kgRLMmkz05fAuBDj9pk6lPvqEnDFdFSpPRYwSxQNj8g9vl0VNHJ7SIVunA3gMQVFdxs2ykmRIBCfyMTrbeKg4tCy2uOBimLS5uIBYba7JKTyj5U8Uyi1pGGnIMUc7KlWFkR6OvoApXYX7qshV0JdC3IoWmaR/NEAqdtww81LRDckHDZk1AICBB0W0/pclKJ9O0zQcjRX1ejQ32Jl6DVLG+67DQzYKUzcpjisi0927vt/WEWe2c7e+QAgBvuTJhCD4Ps6PuGwvs/1FO2SoQ2+npKIydAnFqqUY6Z8pMezcB9nTXwRwX/CTG3hwqmV3/4Eo2CZ+JiaAtFKI+G1PxWs0F29WhNAaWBNYsHsNXCGsZ7Y/xxZ55ZPc6A4IdhZOHHtI1gFE5vXXV6YzVw40dSojytXlq7sQxT4eYdVwBUxAIn3mI2UaxLQ2icRNk0bwiHFLgG6cfwx7sqGfC9AF3Bq8oPCwijvH1Fo+ersO5Zlx8G/WpbrRaaKKoTtFaZKnLLTS1qC/2PmXme/zZX2xK2bgAXqgntxxq89Vvwn/Ohwek5XOAvtgeHPalWNwuOtgFokn80hG4lWmk6NIWkhPwuYsIGp+lPoTXJM4DiDXK2rIUqRvYVW697/rZwH9ssdY7yD5ybZjahEno01pp9b2EIzvFjwygYGsETgJLnIZE+qum2sNd7WsHKhmofLDb20okonfrPr0lyEs7Rp7Gw0uPSbcxZuFeLOhXVQZRInFekNhJg2iWmPlK3Q8VRWga4kJglFqcGzqa/QUzXLRE/6QYOpArX2ojX+9/C2LZHkRM/Vh5cixYeg97vLjKkgKY2EfO1tssN7EQLr1oLh9rLq/lzEIHd0kVFykRMHPZyVgR6u8kALn3NNABoIn4Jla8M1ahiOOdkggWxviZlbU4IJ3BOMZUx2TTc4p+nsHm0/3gysIzH4hXSIxdXgPJay8T1li5RYi456427JzpaCJCErywOEfKoGdiGlnTLEyV8SYhvD17JEnBvR00+rTf+DNsxEswL5JWhQVzrdYl0Tnd85Yq/I0GbGvTjaAgEoBlvag0CecQufrTKMF20MyR2hXROVWjFILDDYvECHnNEfjhyEctPwoBbBvWkIbS2dF4hv/Pi4C7B8QicHT12VBauDLSNTYafz71lSLFanx3IDJG2CPl3WCnnK5WdFw6RWK6AJ7kx1i87qAL0y86wMhXEwtK3+8Qake4ozuOC+antPYjrsE0mhcLxNS4Fvmgv1eVmFdQRP3+bFeFD3jHztTjf7qTFHnQkgPtJXT9yKlJCOD4LfBJAsZt4PXGfJuKS1Z5l+S3FsSuaqUZv0wYew3jOLhwakqH/fkLsih/iAD3TseA5KxUNgpVc5DfMroc7zLhKJiePfi28TAOBACwM+/LU6wI0s9l8sBFTqV7UdAiBan7SRCIImbtqlnMf6GxMhBvhAu2CMlCMck/OYhTrDuLFHvugTvRtiS62Y5Vmt4TM3Kp2OfFfSXosRaba3Y+6Miobvyv+jgnrMsxvchWv9oCb5PcgsB9JM//OiZwt1CGFE8eFosNqlQ882YHCCbDACvJ+e723ADLeRYbSlCTJPo4dVRS51tcZSUVK9s8RAORlAplIJPhNCsDqIgGj3ugEgv9hpzrI0e5qpLIC9qr7RiPv/tRPdsKrQ6C1S907Tu+I84kAsiavPiWgb7Kr1JljpFnk9TaHpj96KoHdlGdDQdMXGigxhgTsq0l5Xsb09SHUr1G3YEJJQsxdYP5F43fvf3Mmizz+jiqeDZvdlYatYSnAjmNfXf/NOSlksv/zMxTthYpTRGf1Iyd3M7oPhCCXgdqdA7o9PltNKLsyzhJCd2WGYLe+Of+92ityNsQQ4GLRdA0JOUgfUQNdpHMu7395LdhLvF/RkQFiFGK24Q0FF8hckJQQsWSetPfzOlUe3uMDfOVXG334U9ab3Q4rMrlIqYKlUI8oCFdJ0tli84yP4gtzwdP/tdtAqopXPsEF9ew/mXmfkIT2UDaJMpfpxVQFgF6GDpfsHMG+VCEEu2Iuh1MCFvE0JENH+Kdq419mvkHIiG63n8jvD4x6GjISoWudX0KDzuSf5315LoEq4MsnhjmbQeSK3x9vsOoay8Vh9w8kRcbiDURpM4qvu+cxxCVqw4khk6ruToLSSkYGxk5VK1hhf2yMjUdp29wyZyJsqzlZANU72RVmc6VD0VIsFSvrcDP598UNC//H8kwSQAK4ZycZxcKe224Htf30IusWfLJ2lqTGNVY46mxY2p3FPddS3NorNOYNoxd21e3VFj1AknkpyVoPpbeLkW7jRSINnhUQB5JjzAdKCxIlcuBfLbKP1oD4N6EvFlFI512A5i662G1lQzL4DYiiZ/qxAXh296neQDBXNBuls+5jRS/aP1QuypYgX+6LSM/uLV/n7JNIX2JPV5lyXzPa0KhXCdtPTKhkhdn/2+dl2v4K3+e+cbdc2TpUOvQJu/tS0Y/brY9U+pGLpYutGixokeetG1YeMOOF/Ej9RlpjZwaX8lCdsg3vDQuPy47tAbwquuyl0afvR9rpvv+i4oxvze7rN2/y0xxhtmYv1hi5q+rNhP0tmrL117aC4Up6D+DMbVvOAcNzVUBWe3FyMWXvcbMZC1csybyKT8jEA3PoPsDf7vC+tuuNdTzjkToVr9kobYak7OwL2TXA11EVho72MjxuQOBT8HDkradkRKpZL+1GwL0Q7lkEPrOgCo0R4cvGS/wiNyJTen7y9kFmDPi4Jz/mIfvBP383s5SX0bjUm0FNMGjBiHJDCa5RUcKQ3eEukesHBwybkRSYS4HjHDRN30LK2++HRRlz/KJ6B9Yvj6oe/8uJTkvknGZpWnR35GjjNn72eCvnuKWe/o4414VBn148iJFMTLWOagGj4T0gvfbqYWMDcu8p9PXxDIUM5iyzD+4nkvRNXlXekv/tX6o1VONAVevlk74JFrRnDYpLk/ygrJAnf8frOKJrirHL5GYoKb1hvY1kxKZs0jGubG16QbJ6J355fw68tzwWI3uXW8mjGGU8LPzZmfaUBQTauphQi9MLJfPTQKVqm5BEQFCoEVIWy5b4wAuArcpGfAewWxY8qhlD7DbiXETgaU+xJqbKx4E9Nqar4+INjH/FmsLGiM8SmqbxqoOgjBm8HNLE1eyBjhrhqzLjr/qaGok/QusNF/cMX5ywYBEW511cfv+BgnQJWXQhfA9GrC9TnWd8Sv6mSjWXgrlnf7LMzmXCQhrTAkGeyQ3/tTooJXtYWl2sraPJQSVaODPDtdgg3lLh6cjx8GgEzp3SxG32wO8gNvzVh4qtgQvhHSMRrTkG0P1t6BpMCAGsPRDAjtEH6sCINQgtpJjQoL2XhJWxoRPrTaPzkFmj5tX16WFrlwRwdHYBw54mP70VnUgtt4zznD7yWu7IQW7BXxP8Fj4kgLkxQeq8iSOAnQVdxfGGArU21xP9HuidzNfwe6+/C9koB4gockFx210FgRmIorLRKq1vF0xtadJcG9qhBYqLooSXE213jVFPvwR+j8nK4g1Zl9lb32rAkqOlwPtSxpTr5jygSXxzMmPzU5roMS52XrpB7Nyo621TndBwyo71GtUqq+vnfeDJ9A7CCd4rWJy9CISutKmjKoz5WgF0s+vgK8ycAFFfa7GY0MCR4AnpuNdj0nKwo7eltRznMHyWhPzSCYJugEY8zPWTxKeC6Z/dBHnOEwPC/pN2S36ziC3OXD/mzE/+a2qg86QjbSETCN3D3oQMPcqOGoCbBRGm1NVjLFtIbvRVTO/lbS7ZjY/fCvRomKNi/DxWyRsYLhVAcl/iUh8FigMacj4CyD7ue3Pm0z+eRKSOl1mj3o1mxqV9tk+O6U2kgkprqhamAaqBl1URK1IhpT3YdiNXco+YfNVh0vuNvNNDpxE05ecy8iZs9wzYQ6nyMzyZBjvxKWKz1Qagi7ycl5SiLaoZU1IvJXg5WY8N5j1Dkqtx7vCctqkde1IZvI8wOXSd9yHGher0gEqJVvDtnRdyzBU6VMipuDxadH1o2tYeaE0eZsJmLOLQb0pv0reV0Gk41jakGujwIPDG/p6aZk6MjHEcHRhV4Z7CUeY5jE3qCbFfEtxFPrXfBNE3ditZsPPVoohU5T6+IaSxrSy8uS291NciXA+uR5stsPf5RS65xLY+q253Gzz9Wr4dbMNtAMaqaxBTur6wvywNT0pLW9G0DNue/y2pLiAwBCsxNA8nJ1c7x86Wrue1RJnJGn7fPvyl2ltYNV025TNV4J5A5eaUeWEHZUIWHpT1zA6uT0jsMg13KTXkyOWy9y4ek/a96qD2EPCKjjVYEX/8Ext0j15+/kb7bs5J/4acuqWQzruWsscMOIp7+84lJTdbuwp+lOa9qkivFuXNmUqr9n4422gNToj2yw/wx35sJWbmdVMLC9IcqsFISx+CetDmy9+b1cpq7JOnrk+fEH3UmPY0xPwdSIHRLG3DKxmKJVQWf9hm7Xfk3iiN18Zu/0asVB5nV31X+jy5Uw7XUR7RhbEcaSQpt9V6oihPSOQJvt4HZ6J+CJh2hclBSxYFIKo6pZi21m1Kb9YF74m4XFpiEy4V83GKqNDBEQYTwp7qmAesdiNfQ0pwDUS8fEFjdbjJ6iBCes1eDi/8qDmnb6EJufNhRZLrEIx6z/KBeSLbNyiOTxWYFFbKIJLMqzaXHOa7b4vliJb+VD49DOzrBu5/bMVcbpZ5P3i0ohjasn7qT2mXQffSK/jGxcsKeFcyg0fTAL0rvKwTRBfspnZYPHyH+15gpPtOwUplfw0KPjr7q63a70xNjnefEs7AZ4DJwYzodYqGiDaW1hEMf+Fh4yH7moXVoXquIh0wni/jTU1IGnFY9Lc+jpn1uOgHo6hDQgrsYVb+m7gikKCz8fiGvVKsW69x9kcLxSRCbhxIAUarl5wgAqrR1JisIzsPmlglB429wSZnOqrihN/gPeSY9/7uEaJTT/YAsBBBE8eVksu1VMXQ84P9D2gMD82OHbH7r0NKU2suoBs/MbY7HYHB4j6a/dU3DtxDdSvzltQfovmUGS0szMiVJ/sCpfyshGG6xSTJTnzI//wHMquPMk2P8NEkUBH3LamqRWSJrwzUJcyu3zaSmHiJlEyKCdvyO+XSRKO+v3pz4UJ8sOtZbb1Olzo9J0HsdkY+kfCPpvVWyAISOzdnmk0DS6F2Lg4zmhPWUGSnabSjYfiziN2ChBy3oJFsR80sHqDE4ujAS/3i0s6wmxdVj6fiLujUg1BPNFVOeKC1vVz7snbP6IlDh6RvgALWc3X08AMqlP4O41Cdvmc6N9vSGdJMC1dYSq9cwayQ94kMo8cjJvEUxaHCNg4BibF1htj4FQASf0994hKUiyq1DdrI0zX6dofKriZyHLXPXCLdKo3tBWSd2R+s7gRKX2PQ2tBmZu+3vRJ2rcP3s/VK6VZTUbLvVZMHTMHAyBnzrJ03jAYJC5x9LgZ/prssN+8+GgyWN4o6C1JcAS35WUw4tuEe0qJuaqIYsuItPT7cgFrwZlM9QxCOGTO4tYeDmU+5qpArnZ3IlV/4m5vIsFxwpqALTtsfQg3fyQcXE9AQlvj1CSJxIq2qSweiFl0VR57kT5xpWgEBAcjOyIpxHmS3h4Cp6zRS1U7ZUuu1oRn1VYLjVKru4bdBPcgrtQBlqe0/138b+NvOIfnslD+B446mHxMyQYV590IAT+fF7We52eEV0v0LyhlgAAAA==",
          },

          "MBJ Women's Solid Short Sleeve Boat Neck V": {
            title: "Kaos Wanita Lengan Pendek",
            category: "Fashion Wanita",
            image: "https://th.bing.com/th/id/OIP.thyrQBZ5DQpAgbmxy97_PAHaHa?w=176&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "Opna Women's Short Sleeve Moisture": {
            title: "Kaos Olahraga Wanita",
            category: "Fashion Wanita",
            image: "https://th.bing.com/th/id/OIP.vx_tWrV9H3uCPr0DxvoHwwHaHa?w=176&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
          },

          "DANVOUY Womens T Shirt Casual Cotton Short": {
            title: "Kaos Casual Wanita",
            category: "Fashion Wanita",
            image: "https://th.bing.com/th/id/OIP.AyP2RUubqvndkEGympqi5gHaHa?w=184&h=184&c=7&r=0&o=7&pid=1.7&rm=3",
          },

        };

        const translated =
          productMap[product.title];

        return {
          ...product,
          title:
            translated?.title ||
            product.title,
          category:
            translated?.category ||
            product.category,
          image:
            translated?.image ||
            product.image,
        };
      });

    setProducts(translatedProducts);

    setCategories([
      "Elektronik",
      "Fashion Pria",
      "Fashion Wanita",
      "Perhiasan",
    ]);

  } catch (err) {

    setError(
      "Gagal mengambil data produk."
    );

  } finally {

    setLoading(false);

  }
};

  let filteredProducts =
    [...products];

  if (
  selectedCategory !== "all" &&
  selectedCategory !== ""
    ) {
         filteredProducts =
          filteredProducts.filter(
          (product) =>
          product.category ===
         selectedCategory
    );
}

  if (search) {
    filteredProducts =
      filteredProducts.filter(
        (product) =>
          product.title
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );
  }

  const totalPages = Math.ceil(
    filteredProducts.length /
      productsPerPage
  );

  const startIndex =
    (currentPage - 1) *
    productsPerPage;

  const currentProducts =
    filteredProducts.slice(
      startIndex,
      startIndex + productsPerPage
    );

  if (loading) return <Loading />;

  if (error)
    return <Error message={error} />;

  return (
    <div className="container">

      <Header
       cartCount={cartItems.length}
       onCartClick={() =>
       setShowCart(true)
       }
      />

      <div className="top-controls">

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <CategoryFilter
          categories={categories}
          selectedCategory={
            selectedCategory
          }
          setSelectedCategory={
            setSelectedCategory
          }
        />

      </div>

      <ProductGrid
        products={currentProducts}
        onDetail={setSelectedProduct}
        onAddCart={(product) => {

        setCartItems((prev) => [
         ...prev,
         product,
       ]);

         }}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={
          setCurrentPage
        }
      />

      <ProductModal
        product={selectedProduct}
        onClose={() =>
          setSelectedProduct(null)
        }
      />

      <CartDrawer
        showCart={showCart}
        cartItems={cartItems}
        onClose={() =>
          setShowCart(false)
        }
        onCheckout={handleCheckout}
      />

    </div>
  );
}

export default App;