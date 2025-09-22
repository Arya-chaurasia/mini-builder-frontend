import React, { useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

// Loader Component
const Loading = () => {
  return (
    <div className="loaderHolder flex items-center justify-center fixed inset-0 bg-black bg-opacity-50 z-50">
      <div className="loaderMain">
        <ClipLoader
          color="#ffffff"
          size={80}
          aria-label="loading-spinner"
        />
      </div>
    </div>
  );
};

// Higher Order Component for loading state
const IsLoadingHOC = (WrappedComponent) => {
  function HOC(props) {
    const [isLoading, setLoading] = useState(false);

    const setLoadingState = (isComponentLoading) => {
      setLoading(isComponentLoading);
    };

    return (
      <>
        {isLoading && <Loading />}
        <WrappedComponent
          {...props}
          isLoading={isLoading}
          setLoading={setLoadingState}
        />
      </>
    );
  }
  return HOC;
};

export default IsLoadingHOC;
