import { Box, Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField, Typography } from '@mui/material'
import React from 'react'
import { useState } from 'react'
import { Link, useNavigate, useNavigation, useParams } from 'react-router-dom'
import axios from "axios";
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { baseUrl } from '../api';

export default function Edit() {
  //const params=useParams()
  //console.log(params.id)
  const {id}=useParams();
  const navigate=useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    amount: 0,
    category: "",

  })
  const [isLoading,setIsLoading]=useState(false); 
  const fetchSingleExpense=async()=>{
  try {
    const res=await axios.get(`${baseUrl}/api/expense/view/${id}`)
    //console.log(res.data)
    if (res.data.success) {
      setFormData(res.data.expenseDetails);
    } else {
      toast.error(res.data.message);
    }
  } catch (error) {
    console.log(error)
  }
};
  useEffect(()=>{
    fetchSingleExpense();
  },[])
    //console.log(formData);
  const handlesubmit =async () => {
    //console.log(formData);
    setIsLoading(true);
    try {
      const res=await axios.put(`${baseUrl}/api/expense/edit/${id}`,formData);
      //console.log(res)
      if (res.data.success) {
        toast.success(res.data.message);
        setTimeout(()=>{
          navigate("/")
        },2000);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
    }
    finally{
      setTimeout(()=>{
       setIsLoading(false);
    },2000);
  };
}
  return (
    <Box>
      <Box sx={{ textAlign: "center" }}>
        <Typography variant="h4">Add expense details</Typography>
      </Box>
      <Box sx={{ p: 4, display: "flex", justifyContent: "center", backgroundColor: "pink", alignItems: "center", }}>
        <Paper sx={{ width: "70%", p: 3 }}>
          <TextField value={formData.title} fullWidth onChange={(e) => setFormData({ ...formData, title: e.target.value })} label="Enter expense title" placeholder='enter expense title here' sx={{ mb: 2 }} />
          <TextField value={formData.amount} fullWidth onChange={(e) => setFormData({ ...formData, amount: e.target.value })} label="Enter expense amount" placeholder='enter expense amount here' type="number" sx={{ mb: 2 }} />
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">Select expense category</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              //value={age}
              label="Select expense category"
              //onChange={handleChange}
              sx={{ mb: 2 }}
            >
              <MenuItem value={"Transport"}>Transport</MenuItem>
              <MenuItem value={"Food"}>Food</MenuItem>
              <MenuItem value={"Other"}>Other</MenuItem>
            </Select>
          </FormControl>
          <Button onClick={handlesubmit} sx={{ mb: 1 }} variant='contained' color="secondary" fullWidth loading={isLoading}>Submit</Button>
          <Button component={Link} to={"/"} sx={{ mb: 1 }} variant='outlined' color="secondary" fullWidth>View entries</Button>
        </Paper>
      </Box>
    </Box>
  )
}
