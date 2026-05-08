import { pinata } from "@/core/utils/config";
import { SubmitAssetPinataRequestModel, SubmitAssetRequestModel } from "./model/submit-asset-model";
import { NFT_COLLECTION_ABI, NFT_COLLECTION_ADDRESS } from "./abi/nft-abi";
import { writeContract } from "@wagmi/core";
import { config } from "../../../config/rainbow-kit-config";

async function submitAssetPinata(data: SubmitAssetPinataRequestModel) {
    try {
        const res = await fetch("/api/pinata-url");
        const { url } = await res.json();

        const result = await pinata.upload.public.json(data).url(url);

        return result;
    } catch (error) {
        console.error("Error uploading data to Pinata: ", error);

        throw error
    }
}


export async function submitAsset(data: SubmitAssetPinataRequestModel) {
    try {
        const pinataResponse = await submitAssetPinata(data);

        const paramRequest: SubmitAssetRequestModel = {
            assetUrl: pinataResponse.cid,
        }

        console.log("paramRequest: ", paramRequest);
        console.log("pinataResponse: ", pinataResponse);

        const result = await writeContract(config, {
            address: NFT_COLLECTION_ADDRESS,
            abi: NFT_COLLECTION_ABI,
            functionName: "mintNft",
            args: [
                paramRequest.assetUrl
            ],
            maxFeePerGas: BigInt(30_000_000),
            maxPriorityFeePerGas: BigInt(2_000_000)
        })

        if (result !== null) {
            return result;
        } else {
            throw new Error("Failed to submit project");
        }

    } catch (error) {
        console.error("Error submitting project: ", error);
        throw new Error(`Failed to submit project: ${error}`);
    }
}