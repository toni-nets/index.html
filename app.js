
(function () {

    "use strict";

    angular.module("tnetsApp", [])

    .controller("MainController",
        ["$scope", "$window", function ($scope, $window) {

        var vm = this;

        vm.year = new Date().getFullYear();

        vm.menuOpen = false;
        vm.scrolled = false;


        // Website navigation

        vm.nav = [

            { label: "Home", href: "#home" },

            { label: "About", href: "#about" },

            { label: "Services", href: "#services" },

            { label: "Our Values", href: "#values" },

            { label: "Our Approach", href: "#approach" }

        ];


        // TNETS business services

        vm.services = [

            {
                number: "01",
                icon: "⇄",
                title: "Import & Export Support",
                description:
                    "Helping businesses explore product buying and selling opportunities across local and international markets."
            },

            {
                number: "02",
                icon: "⌕",
                title: "Product Sourcing",
                description:
                    "Understanding product requirements and helping identify suitable products and purchasing sources."
            },

            {
                number: "03",
                icon: "◇",
                title: "Supplier Discovery",
                description:
                    "Helping businesses identify suitable suppliers and relevant service providers."
            },

            {
                number: "04",
                icon: "↔",
                title: "Buyer & Seller Connections",
                description:
                    "Connecting buyers, sellers and traders to explore potential business opportunities."
            },

            {
                number: "05",
                icon: "◎",
                title: "Trader Coordination",
                description:
                    "Supporting communication and coordination between parties involved in a trade requirement."
            },

            {
                number: "06",
                icon: "⌁",
                title: "Business Opportunity Support",
                description:
                    "Helping businesses explore new products, trading relationships and potential markets."
            }

        ];


        // Header scroll behavior

        angular.element($window).on("scroll", function () {

            $scope.$applyAsync(function () {

                vm.scrolled = $window.pageYOffset > 20;

            });

        });


        // Cleanup scroll listener

        $scope.$on("$destroy", function () {

            angular.element($window).off("scroll");

        });

    }]);

})();
