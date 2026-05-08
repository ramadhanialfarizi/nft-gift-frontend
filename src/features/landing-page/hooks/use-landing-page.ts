import { imageConfig } from "../../../core/image-config";
import { useEffect, useMemo } from "react";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export function useLandingPage() {
    const LandingPageScheme = z.object({
        assetName: z.string().min(1, "Asset name is required"),
        assetDescription: z.string().min(1, "Asset description is required"),
        imageCID: z.string().min(1, "Image CID is required"),
    });

    const methods = useForm({
        resolver: zodResolver(LandingPageScheme),
        defaultValues: {
            assetName: "",
            imageCID: "",
            assetDescription: "",
        },
    });


    const [assetName, setAssetName] = useState<string>("");
    const [assetDescription, setAssetDescription] = useState<string>("");
    const [assetImage, setAssetImage] = useState<string>("");

    const [isSplashScreen, setIsSplashScreen] = useState<boolean>(true);

    const [isConnectedWallet, setIsConnectedWallet] = useState<boolean>(false);

    const iconImg = useMemo(() => {
        return imageConfig.icon.brandIcon;
    }, []);

    const handleAssetNameChange = (value: string) => {
        setAssetName(value);
        methods.setValue("assetName", value, { shouldValidate: true });
    };

    const handleAssetImageChange = (value: string) => {
        setAssetImage(value);
        methods.setValue("imageCID", value, { shouldValidate: true });
    };

    const handleConnectWalletStatus = (status: boolean) => {
        setIsConnectedWallet(status);
    };

    const handleAssetDescriptionChange = (value: string) => {
        setAssetDescription(value);
        methods.setValue("assetDescription", value, { shouldValidate: true });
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
        methods,
        iconImg,
        assetName,
        assetDescription,
        assetImage,
        isSplashScreen,
        isConnectedWallet,
        handleConnectWalletStatus,
        handleAssetNameChange,
        handleAssetDescriptionChange,
        handleAssetImageChange,
    };
}