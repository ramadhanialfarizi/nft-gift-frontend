import { imageConfig } from "../../../core/image-config";
import { useEffect, useMemo } from "react";
import { useState } from "react";
import { useContractRead } from "wagmi";
import { NFT_COLLECTION_ABI } from "../../../repository/nft/abi/nft-abi";

export function useLandingPage() {
    const [assetName, setAssetName] = useState<string>("");
    const [assetDescription, setAssetDescription] = useState<string>("");

    const [isSplashScreen, setIsSplashScreen] = useState<boolean>(true);

    const [disableUploadButton, setDisableUploadButton] = useState<boolean>(true);

    const iconImg = useMemo(() => {
        return imageConfig.icon.brandIcon;
    }, []);

    const handleAssetNameChange = (value: string) => {
        setAssetName(value);
        // methods.setValue("assetName", value, { shouldValidate: true });
    };

    const handleAssetDescriptionChange = (value: string) => {
        setAssetDescription(value);
        // methods.setValue("assetName", value, { shouldValidate: true });
    };

    // const { data: rewardTokenBalance } = useContractRead({
    //     address: rewardTokenAddress,
    //     abi: NFT_COLLECTION_ABI,
    //     functionName: "balanceOf",
    //     args: [address],
    //     enabled: isMounted,
    // });

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsSplashScreen(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return {
        iconImg,
        assetName,
        assetDescription,
        isSplashScreen,
        disableUploadButton,
        handleAssetNameChange,
        handleAssetDescriptionChange,
    };
}