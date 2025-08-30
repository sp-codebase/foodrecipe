import React, { useEffect, useState } from 'react';
import { Link, useLoaderData, useNavigate } from 'react-router-dom';
import { BsStopwatchFill } from "react-icons/bs";
import { FaHeart } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import API from '../api';

export default function RecipeItems() {
    const recipes = useLoaderData();
    const [allRecipes, setAllRecipes] = useState([]);
    const navigate = useNavigate();
    const [isFavRecipe, setIsFavRecipe] = useState(false);

    let path = window.location.pathname === "/myRecipe";
    let favItems = JSON.parse(localStorage.getItem("fav")) ?? [];

    useEffect(() => {
        if (recipes) setAllRecipes(recipes);
    }, [recipes]);

    const onDelete = async (id) => {
        try {
            await API.delete(`/recipe/${id}`);
            setAllRecipes(allRecipes.filter(recipe => recipe._id !== id));
            let updatedFavs = favItems.filter(recipe => recipe._id !== id);
            localStorage.setItem("fav", JSON.stringify(updatedFavs));
        } catch (error) {
            console.error("Delete error:", error);
        }
    };

    const favRecipe = (item) => {
        let filtered = favItems.filter(recipe => recipe._id !== item._id);
        favItems = favItems.filter(recipe => recipe._id === item._id).length === 0 ? [...favItems, item] : filtered;
        localStorage.setItem("fav", JSON.stringify(favItems));
        setIsFavRecipe(prev => !prev);
    };

    return (
        <div className='card-container'>
            {allRecipes?.map((item, index) => (
                <div key={index} className='card' onDoubleClick={() => navigate(`/recipe/${item._id}`)}>
                    <img 
                        src={`${import.meta.env.VITE_API_URL}/images/${item.coverImage}`} 
                        width="120px" 
                        height="100px" 
                        alt={item.title} 
                    />
                    <div className='card-body'>
                        <div className='title'>{item.title}</div>
                        <div className='icons'>
                            <div className='timer'><BsStopwatchFill />{item.time}</div>
                            {!path ? (
                                <FaHeart 
                                    onClick={() => favRecipe(item)} 
                                    style={{ color: favItems.some(res => res._id === item._id) ? "red" : "" }} 
                                />
                            ) : (
                                <div className='action'>
                                    <Link to={`/editRecipe/${item._id}`} className="editIcon"><FaEdit /></Link>
                                    <MdDelete onClick={() => onDelete(item._id)} className='deleteIcon' />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
