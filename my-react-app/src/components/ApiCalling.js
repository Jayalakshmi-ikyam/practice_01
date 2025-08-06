// import React, { useState } from 'react';
// import axios from 'axios';

// const ApiCallExample = () => {
//   const [apiData, setApiData] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;



//   const fetchData = async () => {
//     const url = "https://BluspringQuality-insightful-toucan-rk.cfapps.in30.hana.ondemand.com/api/sap_get/YY1_SOUPLOADEXT_CDS/YY1_SOuploadExt";
//     const username = 'INTEGRATION';
//     const password = 'EaxahPBxEkpqL}dRvAg3sUTVKXVJvaiUfHjmZMBM';
//     const basicAuth = 'Basic ' + window.btoa(`${username}:${password}`); 

//     try {
//       const response = await axios.get(url, {
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: basicAuth,
//         },
//       });

//       if (response.status === 200) {
//         const results = response.data?.d?.results || [];
//         setApiData(results);

//         setCurrentPage(1);

//       } else {
//         console.error("Unexpected Status Code:", response.status);
//         setApiData([]);
//       }
//     } catch (error) {
//       console.error("API Call Failed:", error);
//       setApiData([]);
//     }
//   };

//   const renderHeaderCell = (text) => (
//     <th style={{ padding: '8px', fontWeight: 'bold', textAlign: 'center' }} key={text}>
//       {text}
//     </th>
//   );

//   const renderCell = (text, index) => (
//     <td style={{ padding: '8px', textAlign: 'center' }} key={index}>
//       {text}
//     </td>
//   );

// const filteredData = apiData.filter(item => {
//   const combinedFields = `${item.SoldToParty} ${item.ShipToParty} ${item.BuyerPONumber} ${item.Remarks} ${item.Currency}`.toLowerCase();
//   return combinedFields.includes(searchTerm.toLowerCase());
// });


// const startIndex = (currentPage - 1) * itemsPerPage;
// const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);
// const totalPages = Math.ceil(filteredData.length / itemsPerPage);


//   return (
//     <div style={{ padding: '16px' }}>
//       <div style={{ textAlign: 'center', marginBottom: '20px' }}>
//         <button onClick={fetchData}>Fetch API Data</button>
//       </div>


//       {apiData.length > 0 && (
//   <div style={{ textAlign: 'right', marginBottom: '20px' }}>
//     <input
//       type="text"
//       placeholder="Search Here..."
//       value={searchTerm}
//       onChange={(e) => setSearchTerm(e.target.value)}
//       style={{ padding: '8px', width: '300px', fontSize: '16px' }}
//     />
//   </div>
// )}


//       {apiData.length > 0 ? (
//         <>
//         <div style={{ overflowX: 'auto' }}>
//           <table border="1" cellPadding="0" cellSpacing="0" style={{ borderCollapse: 'collapse', width: '100%' }}>
//             <thead style={{ backgroundColor: '#f0f0f0' }}>
//               <tr>
//                 {['SNo', 'Sold To Party', 'Ship To Party', 'Buyer PO Number', 'Remarks', 'CURRENCY'].map(renderHeaderCell)}
//               </tr>
//             </thead>

//             <tbody>
            

//             {paginatedData.map((item, index) => (
//   <tr key={startIndex + index}>
//     {renderCell(index + 1, `${index}-sno`)}
//     {renderCell(item.SoldToParty || '', `${index}-sold`)}
//     {renderCell(item.ShipToParty || '', `${index}-ship`)}
//     {renderCell(item.BuyerPONumber || '', `${index}-po`)}
//     {renderCell(item.Remarks || '', `${index}-remarks`)}
//     {renderCell(item.Currency || '', `${index}-currency`)}
//   </tr>
// ))}
//             </tbody>
//           </table>
//         </div>

  

//          <div style={{ textAlign: 'center', marginTop: '20px' }}>
//             <button
//               onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//               disabled={currentPage === 1}
//               style={{ marginRight: '10px', padding: '8px 12px' }}
//             >
//               Previous
//             </button>
//             <span>Page {currentPage} of {totalPages}</span>
//             <button
//               onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//               disabled={currentPage === totalPages}
//               style={{ marginLeft: '10px', padding: '8px 12px' }}
//             >
//               Next
//             </button>
//           </div>
      
//         </>
//       ) : (


//         <p style={{ textAlign: 'center' }}>
//        {apiData.length === 0 ? 'No data loaded yet.' : 'No matching results found.'}
//       </p>

//       )}
//     </div>
//   );
// };

// export default ApiCallExample;





import React, { useState } from 'react';
import axios from 'axios';
import {
  Box,
  Button,
  Container,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from '@mui/material';

const ApiCallExample = () => {
  const [apiData, setApiData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const fetchData = async () => {
    const url = "https://BluspringQuality-insightful-toucan-rk.cfapps.in30.hana.ondemand.com/api/sap_get/YY1_SOUPLOADEXT_CDS/YY1_SOuploadExt";
    const username = 'INTEGRATION';
    const password = 'EaxahPBxEkpqL}dRvAg3sUTVKXVJvaiUfHjmZMBM';
    const basicAuth = 'Basic ' + window.btoa(`${username}:${password}`);

    try {
      const response = await axios.get(url, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: basicAuth,
        },
      });

      if (response.status === 200) {
        const results = response.data?.d?.results || [];
        setApiData(results);
        setCurrentPage(1);
      } else {
        console.error("Unexpected Status Code:", response.status);
        setApiData([]);
      }
    } catch (error) {
      console.error("API Call Failed:", error);
      setApiData([]);
    }
  };

  const filteredData = apiData.filter(item => {
    const combinedFields = `${item.SoldToParty} ${item.ShipToParty} ${item.BuyerPONumber} ${item.Remarks} ${item.Currency}`.toLowerCase();
    return combinedFields.includes(searchTerm.toLowerCase());
  });

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box textAlign="center" mb={3}>
        <Button variant="contained" onClick={fetchData}>Fetch API Data</Button>
      </Box>

      {apiData.length > 0 && (
        <Box display="flex" justifyContent="flex-end" mb={2}>
          <TextField
            label="Search Here..."
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ width: 300 }}
          />
        </Box>
      )}

      {apiData.length > 0 ? (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead sx={{ backgroundColor: '#f0f0f0' }}>
                <TableRow>
                  {['SNo', 'Sold To Party', 'Ship To Party', 'Buyer PO Number', 'Remarks', 'CURRENCY'].map((text) => (
                    <TableCell key={text} align="center"><b>{text}</b></TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedData.map((item, index) => (
                  <TableRow key={startIndex + index}>
                    <TableCell align="center">{index + 1}</TableCell>
                    <TableCell align="center">{item.SoldToParty || ''}</TableCell>
                    <TableCell align="center">{item.ShipToParty || ''}</TableCell>
                    <TableCell align="center">{item.BuyerPONumber || ''}</TableCell>
                    <TableCell align="center">{item.Remarks || ''}</TableCell>
                    <TableCell align="center">{item.Currency || ''}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box display="flex" justifyContent="center" alignItems="center" mt={3}>
            <Button
              variant="outlined"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              sx={{ mr: 2 }}
            >
              Previous
            </Button>
            <Typography variant="body1">
              Page {currentPage} of {totalPages}
            </Typography>
            <Button
              variant="outlined"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              sx={{ ml: 2 }}
            >
              Next
            </Button>
          </Box>
        </>
      ) : (
        <Typography textAlign="center" variant="body1" mt={4}>
          {apiData.length === 0 ? 'No data loaded yet.' : 'No matching results found.'}
        </Typography>
      )}
    </Container>
  );
};

export default ApiCallExample;
