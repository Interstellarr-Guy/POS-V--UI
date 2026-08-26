import { useEffect, useState } from "react";

import {
    getProducts,
    createProduct
} from "../service/productService";

import {
    getGroups,
    createGroup
} from "../service/groupService";


function ProductTiles({

    page,

    setPage,

}) {
    

    const [selectedGroup, setSelectedGroup] = useState(null);

    const [products, setProducts] = useState([]);

    const [showNewProduct, setShowNewProduct] =
        useState(false);

    const [selectedProduct, setSelectedProduct] =
        useState(null);

    const [groups, setGroups] = useState([]);

    const [showNewGroup, setShowNewGroup] =
    useState(false);

    const [groupName, setGroupName] =
    useState("");

    const [form, setForm] = useState({
        name: "",
        price: "",
        tax: "",
        groupId: 1
    });

    const displayedProducts = selectedGroup
    ? products.filter(
        product =>
            product.group?.id === selectedGroup.id
      )
    : products.filter(
        product =>
            product.group === null ||
            product.group === undefined
      );

    useEffect(() => {
        loadProducts();
        loadGroups();
    }, []);

    const loadGroups = async () => {

    try {

        const response = await getGroups();

        setGroups(response.data);

    } catch (error) {

        console.error("Failed to load groups", error);
    }
};   

    const handleCreateGroup = async () => {

    if (!groupName.trim()) {
        return;
    }

    try {

        const response = await createGroup({
            name: groupName
        });

        setGroups(prev => [
            ...prev,
            response.data
        ]);

        setGroupName("");

        setShowNewGroup(false);

    } catch (error) {

        console.error("Failed to create group", error);
    }
};

    const loadProducts = async () => {

        try {

            const response = await getProducts();

            setProducts(response.data);

        } catch (error) {

            console.error("Failed to load products", error);
        }
    };

    const handleSave = async () => {

        try {

            const response = await createProduct(form);

            setProducts(prev => [
                ...prev,
                response.data
            ]);

            setShowNewProduct(false);

            setForm({
                name: "",
                price: "",
                tax: "",
                groupId: 1
            });

        } catch (error) {

            console.error("Failed to create product", error);
        }
    };

    return (
    <div className="pos-container w-full">

        <h2 className="pb-2 pt-2">
            Products
        </h2>


        {/* GROUPS */}

        <div className="product-grid ml-5 mt-5">

            {groups.map(group => (

                <button
                    key={group.id}
                    className="group-tile"
                    onClick={() => {
                        setSelectedGroup(group);
                        setSelectedProduct(null);
                    }}
                >

                    <strong>
                        {group.name}
                    </strong>

                </button>

            ))}

        </div>


        {/* PRODUCT AREA */}

        <div className="mt-5">

            {selectedGroup && (

                <button
                    className="mb-4"
                    onClick={() => {
                        setSelectedGroup(null);
                        setSelectedProduct(null);
                    }}
                >
                    ← Back to Main Menu
                </button>

            )}

            <h3>

                {selectedGroup
                    ? `${selectedGroup.name} Products`
                    : "Main Menu Products"
                }

            </h3>


            <div className="product-grid ml-5 mt-5">

                {displayedProducts.map(product => (

                    <button
                        key={product.id}
                        className="product-tile"
                        onClick={() =>
                            setSelectedProduct(product)
                        }
                    >

                        <strong>
                            {product.name}
                        </strong>

                        <span className="text-[#2f3b2e]">
                            ₹{product.price}
                        </span>

                    </button>

                ))}


                {/* NEW PRODUCT */}

                <button
                    className="new-tile"
                    onClick={() =>
                        setShowNewProduct(true)
                    }
                >
                    + New Product
                </button>
                 
                 
                
        {/* NEW GROUP */}

        <button
            className="new-tile"
            onClick={() =>
                setShowNewGroup(true)
            }
        >
            + New Group
        </button> 
            </div>

        </div>




        {/* SELECTED PRODUCT */}

        {selectedProduct && (

            <div className="product-details">

                <h3>
                    {selectedProduct.name}
                </h3>

                <p>
                    Price: ₹{selectedProduct.price}
                </p>

                <p>
                    Tax: {selectedProduct.tax}%
                </p>

            </div>

        )}


        {/* PRODUCT FORM */}

        {showNewProduct && (

            <div className="product-form">

                <h3>New Product</h3>

                <input
                    placeholder="Product name"
                    value={form.name}
                    onChange={e =>
                        setForm({
                            ...form,
                            name: e.target.value
                        })
                    }
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={form.price}
                    onChange={e =>
                        setForm({
                            ...form,
                            price: e.target.value
                        })
                    }
                />

                <input
                    type="number"
                    placeholder="Tax %"
                    value={form.tax}
                    onChange={e =>
                        setForm({
                            ...form,
                            tax: e.target.value
                        })
                    }
                />

                <button onClick={handleSave}>
                    Save
                </button>

                <button
                    onClick={() =>
                        setShowNewProduct(false)
                    }
                >
                    Cancel
                </button>

            </div>

        )}


        {/* GROUP FORM */}

        {showNewGroup && (

            <div className="product-form">

                <h3>New Group</h3>

                <input
                    type="text"
                    placeholder="Group name"
                    value={groupName}
                    onChange={e =>
                        setGroupName(e.target.value)
                    }
                />

                <button
                    onClick={handleCreateGroup}
                >
                    Save
                </button>

                <button
                    onClick={() => {
                        setShowNewGroup(false);
                        setGroupName("");
                    }}
                >
                    Cancel
                </button>

            </div>

        )}

    </div>
);
}

export default ProductTiles;