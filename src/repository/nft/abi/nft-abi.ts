export const NFT_COLLECTION_ADDRESS = (process.env
    .NEXT_PUBLIC_NFT_COLLECTION_ADDRESS || "") as `0x${string}`;

export const NFT_COLLECTION_ABI = [
    {
        "type": "constructor",
        "stateMutability": "nonpayable",
        "inputs": [
            {
                "name": "_rewardTokenAddress",
                "type": "address",
                "internalType": "address"
            }
        ]
    },

    // =========================
    // Errors
    // =========================
    {
        "type": "error",
        "name": "ERC721IncorrectOwner",
        "inputs": [
            {
                "name": "sender",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ERC721InsufficientApproval",
        "inputs": [
            {
                "name": "operator",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "ERC721InvalidApprover",
        "inputs": [
            {
                "name": "approver",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ERC721InvalidOperator",
        "inputs": [
            {
                "name": "operator",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ERC721InvalidOwner",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ERC721InvalidReceiver",
        "inputs": [
            {
                "name": "receiver",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ERC721InvalidSender",
        "inputs": [
            {
                "name": "sender",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ERC721NonexistentToken",
        "inputs": [
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },

    // =========================
    // Events
    // =========================
    {
        "type": "event",
        "name": "Approval",
        "anonymous": false,
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address",
                "indexed": true
            },
            {
                "name": "approved",
                "type": "address",
                "internalType": "address",
                "indexed": true
            },
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256",
                "indexed": true
            }
        ]
    },
    {
        "type": "event",
        "name": "ApprovalForAll",
        "anonymous": false,
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address",
                "indexed": true
            },
            {
                "name": "operator",
                "type": "address",
                "internalType": "address",
                "indexed": true
            },
            {
                "name": "approved",
                "type": "bool",
                "internalType": "bool",
                "indexed": false
            }
        ]
    },
    {
        "type": "event",
        "name": "BatchMetadataUpdate",
        "anonymous": false,
        "inputs": [
            {
                "name": "_fromTokenId",
                "type": "uint256",
                "internalType": "uint256",
                "indexed": false
            },
            {
                "name": "_toTokenId",
                "type": "uint256",
                "internalType": "uint256",
                "indexed": false
            }
        ]
    },
    {
        "type": "event",
        "name": "MetadataUpdate",
        "anonymous": false,
        "inputs": [
            {
                "name": "_tokenId",
                "type": "uint256",
                "internalType": "uint256",
                "indexed": false
            }
        ]
    },
    {
        "type": "event",
        "name": "Transfer",
        "anonymous": false,
        "inputs": [
            {
                "name": "from",
                "type": "address",
                "internalType": "address",
                "indexed": true
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address",
                "indexed": true
            },
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256",
                "indexed": true
            }
        ]
    },
    {
        "type": "event",
        "name": "mintNFTInfo",
        "anonymous": false,
        "inputs": [
            {
                "name": "sender",
                "type": "address",
                "internalType": "address",
                "indexed": true
            },
            {
                "name": "message",
                "type": "string",
                "internalType": "string",
                "indexed": false
            }
        ]
    },
    {
        "type": "event",
        "name": "rewardInfo",
        "anonymous": false,
        "inputs": [
            {
                "name": "sender",
                "type": "address",
                "internalType": "address",
                "indexed": true
            },
            {
                "name": "messsage",
                "type": "string",
                "internalType": "string",
                "indexed": false
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256",
                "indexed": false
            }
        ]
    },

    // =========================
    // Read Functions
    // =========================
    {
        "type": "function",
        "name": "balanceOf",
        "stateMutability": "view",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "function",
        "name": "getApproved",
        "stateMutability": "view",
        "inputs": [
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "function",
        "name": "isApprovedForAll",
        "stateMutability": "view",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "operator",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ]
    },
    {
        "type": "function",
        "name": "mintCount",
        "stateMutability": "view",
        "inputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "function",
        "name": "name",
        "stateMutability": "view",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "string",
                "internalType": "string"
            }
        ]
    },
    {
        "type": "function",
        "name": "ownerOf",
        "stateMutability": "view",
        "inputs": [
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "function",
        "name": "supportsInterface",
        "stateMutability": "view",
        "inputs": [
            {
                "name": "interfaceId",
                "type": "bytes4",
                "internalType": "bytes4"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ]
    },
    {
        "type": "function",
        "name": "symbol",
        "stateMutability": "view",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "string",
                "internalType": "string"
            }
        ]
    },
    {
        "type": "function",
        "name": "tokenURI",
        "stateMutability": "view",
        "inputs": [
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "string",
                "internalType": "string"
            }
        ]
    },

    // =========================
    // Write Functions
    // =========================
    {
        "type": "function",
        "name": "approve",
        "stateMutability": "nonpayable",
        "inputs": [
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "mintNft",
        "stateMutability": "nonpayable",
        "inputs": [
            {
                "name": "_tokenUri",
                "type": "string",
                "internalType": "string"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "safeTransferFrom",
        "stateMutability": "nonpayable",
        "inputs": [
            {
                "name": "from",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "safeTransferFrom",
        "stateMutability": "nonpayable",
        "inputs": [
            {
                "name": "from",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "setApprovalForAll",
        "stateMutability": "nonpayable",
        "inputs": [
            {
                "name": "operator",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "approved",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "transferFrom",
        "stateMutability": "nonpayable",
        "inputs": [
            {
                "name": "from",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": []
    }
]